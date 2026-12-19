"""Private in-memory Chromium comparison. Never serve, save or publish the private pages.

Usage: python3 tools/private-parity.py accepted.html react.js react-dom.js
Supply the exact 2.01.91 standalone HTML and trusted React 18.2.0 UMD production files.
"""
import hashlib, json, os, re, runpy, sys
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
SOURCE = "b89a123cab005d95b4dda6127c57bca4e3b577ff8e71416efb069a71e3c38b81"
MODULES = ['core/restore-selection', 'core/config', 'core/time', 'core/next',
           'core/merge', 'core/privacy', 'peptides/schedule']

def integrated(source):
    if hashlib.sha256(source).hexdigest() != SOURCE:
        raise ValueError('Unexpected source revision')
    split = runpy.run_path(str(ROOT / 'tools/split-private-app.py'))['split']
    shell, assets, manifest = split(source)
    key = 'js/legacy/05-inline.js'
    code = assets[key].decode()
    # Copy the legacy perpetual exception in memory only, from the pinned source.
    match = re.search(r'==="([^"]+)"', code.splitlines()[6194])
    if not match or not manifest['roundtripExact']:
        raise ValueError('Source layout mismatch')
    for module in MODULES:
        path = 'js/' + module + '.js'
        assets[path] = (ROOT / path).read_bytes()
    scripts = ''.join('<script src="js/'+m+'.js"></script>' for m in MODULES)
    scripts += '<script>FluxConfig.applySettings({perpetualIds:'+json.dumps([match[1]])+'});</script>'
    entry = '<script src="'+key+'">'
    if shell.count(entry.encode()) != 1:
        raise ValueError('Entry point mismatch')
    assets['index.html'] = shell.replace(entry.encode(), (scripts+entry).encode())
    start = code.index('ReactDOM.render(h(FluxHealthErrorBoundary')
    end = code.index('\n',start)
    assets[key] = (code[:start]+'FluxRestoreBeforeMount().then(function(){'+code[start:end]+
                   "}).catch(function(){document.getElementById('root').textContent='Could not verify active profile. Reload to retry.';});"+code[end:]).encode()
    return assets

SEED = "if(!localStorage.seeded){\n    localStorage.seeded='1';\n    for (let k of ['healthOnboardSeen','profileOnboardSeen','profileSwitchIntroSeen','sectionIntroSeen_peptides_v3','sectionIntroSeen_workouts','sectionIntroSeen_fasting']) localStorage['fluxh_'+k]='true';\n    localStorage.fluxh_peptide_people_v1=JSON.stringify([{id:'demo-alpha',name:'Alpha'},{id:'demo-beta',name:'Beta'}]);\n    localStorage.fluxh_peptide_active_person_v1=JSON.stringify('demo-alpha');\n    localStorage.fluxh_peptide_profiles_v3=JSON.stringify(['alpha','beta'].map(x=>({id:'demo-'+x+'-item',personId:'demo-'+x,name:'Fixture '+x,startDate:'2026-01-01',active:true,scheduleMode:'daily',time:'23:55',doseAmount:'1',route:'subq',fasted:true})));\n  }"

def exercise(browser, assets, libs, recovery):
    context = browser.new_context(viewport={'width':390,'height':844},
                                  timezone_id='America/Los_Angeles', service_workers='block')
    def intercept(route):
        url = urlsplit(route.request.url)
        path = url.path.lstrip('/')
        if url.netloc == 'localhost' and path in assets:
            mime = 'text/html' if path == 'index.html' else ('text/css' if path.endswith('.css') else 'text/javascript')
            route.fulfill(body=assets[path], content_type=mime+'; charset=utf-8')
        elif route.request.url in libs:
            route.fulfill(body=libs[route.request.url], content_type='text/javascript')
        else:
            route.abort()
    context.route('**/*', intercept)
    page = context.new_page()
    page.add_init_script(SEED)
    page.clock.set_fixed_time('2026-12-18T22:00:00Z')
    page.goto('http://localhost/index.html')
    page.locator('.splash-screen').wait_for(state='hidden', timeout=10000)
    page.set_default_timeout(5500)
    screens = []
    for label in ['BETA','ALPHA','PEPTIDES','HOME','WORKOUTS','HOME','BETA','FASTING','HOME']:
        if label == 'HOME' and page.get_by_text('Pick Your Style').count():
            page.get_by_text('Not sure yet', exact=False).click()
        page.locator('button').filter(has_text=re.compile('^'+label+'$', re.I)).first.click()
        page.wait_for_timeout(350)
        text = page.locator('#root').inner_text()
        if label in ('ALPHA','BETA'):
            other = 'alpha' if label=='BETA' else 'beta'
            if 'fixture '+label.lower() not in text.lower() or 'fixture '+other in text.lower():
                raise RuntimeError('Profile isolation failed')
        screens.append(hashlib.sha256(text.encode()).digest())
    if recovery:
        page.wait_for_timeout(550)
        page.evaluate("localStorage.removeItem('fluxh_peptide_active_person_v1')")
    page.reload()
    page.wait_for_function("""()=>JSON.parse(localStorage.fluxh_peptide_active_person_v1||'null')==='demo-beta'""")
    if not page.evaluate("""async()=>{
      const scoped=collectHealthBackupData({peptideProfileIds:['demo-beta']}).data;
      const rows=scoped.fluxh_peptide_profiles_v3;
      if(scoped.fluxh_peptide_people_v1.length!==1 || !rows.some(x=>x.id==='demo-beta-item') ||
         rows.some(x=>x.id==='demo-alpha-item')) return false;
      const data=collectHealthBackupData();
      localStorage.removeItem('fluxh_peptide_people_v1');
      const result=await applyFluxHealthBackupImport(data);
      return result.ok && JSON.parse(localStorage.fluxh_peptide_people_v1).map(x=>x.id).join(',')==='demo-alpha,demo-beta';
    }"""):
        raise RuntimeError('Synthetic backup round trip failed')
    context.close()
    return screens

if __name__ == '__main__':
    source, react, dom = (Path(x).read_bytes() for x in sys.argv[1:])
    assets = integrated(source)
    libs = {'https://cdn.jsdelivr.net/npm/'+name+'@18.2.0/umd/'+name+'.production.min.js':data
            for name,data in [('react',react),('react-dom',dom)]}
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv('CHROME_BIN'))
        baseline = exercise(browser, {'index.html':source}, libs, False)
        trial = exercise(browser, assets, libs, True)
        if baseline != trial:
            raise RuntimeError('Screen text changed')
        print('PASS nine screen comparisons, profile isolation, recovery and synthetic backup functions')
        browser.close()
