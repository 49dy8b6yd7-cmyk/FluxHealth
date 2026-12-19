"""Exercise the synthetic demo and a missing dependency in isolated browser profiles."""
import pathlib, shutil, tempfile

ROOT = pathlib.Path(__file__).resolve().parents[1]
PROBE = """
<script>
const probe = setInterval(function () {
  const state = document.getElementById('status');
  const result = document.getElementById('out');
  if (state.className === 'err') {
    document.body.dataset.test = state.textContent === 'Failed to load js/core/config.js' ? 'blocked' : 'error';
    clearInterval(probe);
  } else if (state.textContent.startsWith('Modules loaded:') && !state.dataset.clicked) {
    state.dataset.clicked = 'yes';
    document.getElementById('demo').click();
  } else if (result.textContent.includes('Demo Compound D') &&
             !result.textContent.includes('Demo Compound P') &&
             result.textContent.includes('Pacific/Auckland') && !FluxUI.shell.cutoverReady) {
    document.body.dataset.test = 'passed';
    clearInterval(probe);
  }
}, 50);
</script>
"""

def stage(site):
    for folder in ['js', 'fixtures/synthetic']:
        shutil.copytree(ROOT / folder, site / folder)
    html = (ROOT / 'thin-shell.html').read_text()
    (site / 'probe.html').write_text(html.replace('</body>', PROBE + '</body>'))

def run():
    import os
    from playwright.sync_api import sync_playwright
    with tempfile.TemporaryDirectory() as work, sync_playwright() as pw:
        site = pathlib.Path(work) / 'site'
        stage(site)
        browser = pw.chromium.launch(executable_path=os.environ.get('CHROME_BIN'))
        try:
            for expected in ('passed', 'blocked'):
                if expected == 'blocked':
                    (site / 'js/core/config.js').unlink()
                page = browser.new_page(service_workers='block')
                def local(route):
                    from urllib.parse import urlsplit
                    url = urlsplit(route.request.url)
                    asset = (site / url.path.lstrip('/')).resolve()
                    if url.netloc == 'localhost' and asset.is_relative_to(site) and asset.is_file():
                        route.fulfill(path=asset)
                    else:
                        route.abort()
                page.route('**/*', local)
                page.clock.set_fixed_time('2026-12-18T00:00:00Z')
                page.goto('http://localhost/probe.html')
                page.wait_for_selector('body[data-test="' + expected + '"]', timeout=10000)
                print('PASS synthetic harness', expected)
                if expected == 'passed':
                    page.add_script_tag(url='/js/core/restore-selection.js')
                    page.add_script_tag(path=ROOT / 'tests/selection.js')
                    if not page.evaluate('verifySelection()'):
                        raise SystemExit('Selection checks failed')
                    print('PASS IndexedDB selection recovery and owner guards')
                page.close()
        finally:
            browser.close()

if __name__ == '__main__':
    run()
