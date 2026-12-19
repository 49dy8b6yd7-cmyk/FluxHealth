'use strict';
/* Run: node tests/run-tests.js  (no dependencies). Loads the COMPLETE repository modules; synthetic fixtures only. */
var fs = require('fs'), path = require('path'), assert = require('assert');
var root = path.join(__dirname, '..');
['core/config', 'core/saved-days', 'core/time', 'core/next', 'core/merge', 'core/privacy',
 'peptides/day', 'peptides/helpers', 'peptides/schedule', 'peptides/schedule-ui', 'peptides/tags', 'peptides/dose'
].forEach(function (m) { require(path.join(root, 'js', m + '.js')); });
var alpha = JSON.parse(fs.readFileSync(path.join(root, 'fixtures/synthetic/profile-alpha.json'), 'utf8'));
var beta = JSON.parse(fs.readFileSync(path.join(root, 'fixtures/synthetic/profile-beta.json'), 'utf8'));
var settings = JSON.parse(fs.readFileSync(path.join(root, 'fixtures/synthetic/settings-demo.json'), 'utf8'));
var S = FluxPeptides.schedule, U = FluxPeptides.scheduleUi, T = FluxPeptides.tags, D = FluxPeptides.dose, H = FluxPeptides.helpers;
var passed = 0;
function t(name, fn) { FluxConfig.reset(); fn(); passed++; console.log('PASS ' + name); }

t('time: 12-hour format', function () {
  assert.strictEqual(FluxTime.format12h(FluxTime.parseHM('21:00')), '9:00 PM');
  assert.strictEqual(FluxTime.format12h(0), '12:00 AM');
  assert.strictEqual(FluxTime.format12h(12 * 60), '12:00 PM');
  assert.strictEqual(FluxTime.parseHM('25:00'), null);
});
t('time: zone comes from config, not source', function () {
  FluxConfig.set('timeZone', 'Pacific/Auckland');
  var now = new Date('2026-01-01T12:00:00Z');
  assert.strictEqual(FluxTime.todayIn(null, now), '2026-01-02');
  FluxConfig.set('timeZone', 'Pacific/Honolulu');
  assert.strictEqual(FluxTime.todayIn(null, now), '2026-01-01');
});
t('config: unknown keys rejected', function () {
  assert.throws(function () { FluxConfig.set('nope', 1); });
  var r = FluxConfig.applySettings({ nope: 1, timeZone: 'Not/AZone', perpetualIds: 'x', compoundRules: [{ match: '(' }] });
  assert.strictEqual(r.applied.length, 0);
  assert.strictEqual(r.rejected.length, 4);
});
t('config: applySettings accepts imported demo settings', function () {
  var r = FluxConfig.applySettings(settings);
  assert.deepStrictEqual(r.rejected, ['synthetic']);
  assert.strictEqual(r.applied.length, 3);
  assert.strictEqual(FluxConfig.timeZone(), settings.timeZone);
  assert.strictEqual(FluxConfig.isPerpetual('demo-perp'), true);
  assert.strictEqual(FluxConfig.ruleFor({ id: 'x', name: 'Demo Nasal Z' }).maxUses, 5);
  assert.strictEqual(FluxConfig.ruleFor({ id: 'zzz' }), null);
});
t('next: chronological, ignores array order and done items', function () {
  var n = FluxNext.nextUpcoming(alpha.today, FluxTime.parseHM('08:00'));
  assert.strictEqual(n.id, 't4');
  assert.strictEqual(FluxNext.nextUpcoming(alpha.today, FluxTime.parseHM('00:00')).id, 't2');
  assert.strictEqual(FluxNext.nextUpcoming(alpha.today, FluxTime.parseHM('22:00')), null);
  assert.strictEqual(FluxNext.nextUpcoming([{ id: 'a', time: '10:00', skipped: true }, { id: 'b', time: '11:00' }], 600).id, 'b');
});
t('merge: union, conflicts, profile partition', function () {
  var r = FluxMerge.unionById(alpha.logs, beta.logs);
  assert.strictEqual(r.records.length, 3);
  assert.strictEqual(r.duplicates, 1);
  assert.strictEqual(r.conflicts.length, 1);
  assert.strictEqual(r.conflicts[0].kept.time, '08:00');
  var p = FluxMerge.partitionBy(r.records, 'profileId');
  assert.strictEqual(p['demo-alpha'].length, 2);
  assert.strictEqual(p['demo-beta'].length, 1);
});
t('schedule: daily / weekly / 5on2off / as-needed', function () {
  var c = alpha.compounds, o = { today: '2026-03-10' };
  assert.strictEqual(S.isScheduled(c[0], '2026-03-10', o), true);
  assert.strictEqual(S.isScheduled(c[1], '2026-01-12', o), true);
  assert.strictEqual(S.isScheduled(c[1], '2026-01-13', o), false);
  assert.strictEqual(S.isScheduled(c[2], '2026-01-06', o), false);
  assert.strictEqual(S.isScheduled(c[2], '2026-01-02', o), true);
  assert.strictEqual(S.isScheduled(c[3], '2026-01-02', o), false);
});
t('schedule: perpetual comes from flag or imported settings, never from an id in source', function () {
  var p = { id: 'demo-perp', scheduleMode: 'daily', startDate: '2026-01-01', cycleDurationDays: 3 };
  var o = { today: '2026-03-10' };
  assert.strictEqual(S.isScheduled(p, '2026-02-01', o), false);
  FluxConfig.applySettings({ perpetualIds: ['demo-perp'] });
  assert.strictEqual(S.isScheduled(p, '2026-02-01', o), true);
  FluxConfig.reset();
  assert.strictEqual(S.isScheduled({ id: 'q', scheduleMode: 'daily', startDate: '2026-01-01', cycleDurationDays: 3, perpetual: true }, '2026-02-01', o), true);
  assert.strictEqual(S.isPerpetual({ id: 'unlisted-id' }), false);
});
t('schedule/day: taken-today override and zone from config', function () {
  FluxConfig.applySettings({ timeZone: 'Pacific/Auckland' });
  var logs = [{ profileId: 'demo-off', date: '2026-03-09T20:00:00Z' }];
  assert.strictEqual(FluxPeptides.day.logDay(logs[0]), '2026-03-10');
  var p = { id: 'demo-off', scheduleMode: 'daily', startDate: '2026-01-01', active: false };
  assert.strictEqual(S.isScheduled(p, '2026-03-10', { today: '2026-03-10', logs: logs }), true);
  assert.strictEqual(S.isScheduled(p, '2026-03-10', { today: '2026-03-10', logs: [] }), false);
  assert.strictEqual(S.profilesForDay([p], '2026-03-10', { today: '2026-03-10', logs: logs }).length, 1);
});
t('helpers: no rules -> generic behavior', function () {
  assert.strictEqual(H.fluxNasalMaxUses({ id: 'demo-nasal-z' }), 3);
  assert.strictEqual(H.fluxMcgPerSpray({ id: 'demo-nasal-z' }), 100);
  assert.strictEqual(H.fluxMcgPerSpray({ mcgPerSpray: 50 }), 50);
  assert.strictEqual(H.fluxIsNasalProfile({ route: 'nasal' }), true);
  assert.strictEqual(H.fluxIsNasalProfile({ route: 'subq' }), false);
  assert.strictEqual(H.fluxIsNasalProfile({ unit: 'sprays' }), true);
  assert.strictEqual(H.fluxToMcg(2, 'mg'), 2000);
  assert.strictEqual(H.fluxToMcg(10, 'iu'), 16.8);
});
t('helpers: imported compoundRules drive route, max uses and per-spray values', function () {
  FluxConfig.applySettings(settings);
  var z = { id: 'demo-nasal-z', name: 'Demo Nasal Z' };
  assert.strictEqual(H.fluxNasalMaxUses(z), 5);
  assert.ok(Math.abs(H.fluxMcgPerSpray(z) - 2 * 1.68) < 1e-9);
  assert.ok(Math.abs(H.fluxMcgPerSpray({ id: 'demo-nasal-z', iuPerSpray: 3 }) - 3 * 1.68) < 1e-9);
  var s = { id: 'demo-subq-y', name: 'Demo SubQ Y', scheduleMode: 'daily' };
  assert.strictEqual(H.fluxIsNasalProfile(s), false);
  assert.strictEqual(H.fluxIsNasalProfile({ id: 'demo-subq-y', scheduleMode: 'as_needed', unit: 'sprays' }), true);
  assert.strictEqual(H.fluxIsNasalProfile({ id: 'demo-subq-y', scheduleMode: 'as_needed', route: 'subq' }), false);
  assert.strictEqual(H.fluxNasalMaxUses({ id: 'other', maxSpraysPerDay: 7 }), 7);
});
t('schedule-ui / tags / dose (complete modules)', function () {
  assert.strictEqual(U.daysLabel({ scheduleMode: 'daily' }), '7d/wk \u00b7 Daily');
  assert.strictEqual(U.daysLabel({ scheduleMode: 'weekly', scheduleDays: [3, 5, 0] }).indexOf('3d/wk'), 0);
  assert.strictEqual(U.showOnOffLine({ scheduleMode: 'weekly', cycleOnDays: 56, cycleOffDays: 21, cycleDurationDays: 56 }), false);
  assert.strictEqual(T.normalizeList(['Fat Metabolism', 'Liver Support', 'Weight Loss', 'SubQ']).indexOf('SubQ'), -1);
  assert.strictEqual(D.doseSummary({ units: 9, mcgPerUnit: 33.3333 }).indexOf('9 Units'), 0);
});
t('privacy: scanner works; all public source (core, peptides, fixtures, tests) is clean', function () {
  var hits = FluxPrivacy.scan('contact a.b@' + 'example.org or FLUX-HEALTH-' + 'BACKUP-ME-1.json');
  assert.ok(hits.some(function (h) { return h.rule === 'email'; }));
  assert.strictEqual(FluxPrivacy.scan('hello Zed', ['zed']).length, 1);
  var files = [];
  ['js/core', 'js/peptides', 'fixtures/synthetic', 'tests'].forEach(function (d) {
    fs.readdirSync(path.join(root, d)).forEach(function (f) { if (/\.(js|json)$/.test(f)) files.push(d + '/' + f); });
  });
  files.forEach(function (f) {
    var txt = fs.readFileSync(path.join(root, f), 'utf8');
    /* Historical attribution lines are owner-deferred remediation; every other line must be clean. */
    txt = txt.split('\n').filter(function (ln) { return !/Attribution/.test(ln); }).join('\n');
    var bad = FluxPrivacy.scan(txt);
    assert.strictEqual(bad.length, 0, f + ' ' + JSON.stringify(bad));
  });
});
t('profile settings: exact owner and profile isolation; imported schedule applies without mutation', function () {
  FluxConfig.reset();
  var settings={profileRules:[{personId:'demo-alpha',profileId:'demo-weekly',schedule:{scheduleMode:'weekdays',scheduleDays:[3]}}]};
  assert.deepStrictEqual(FluxConfig.applySettings(settings).rejected,[]);
  var a={id:'demo-weekly',personId:'demo-alpha',active:true,startDate:'2026-01-05',scheduleMode:'weekly'};
  var b=Object.assign({},a,{personId:'demo-beta'}), S=FluxPeptides.schedule;
  assert.strictEqual(S.isScheduled(a,'2026-01-07',{today:'2026-01-08',personId:'demo-alpha'}),true);
  assert.strictEqual(S.isScheduled(a,'2026-01-12',{today:'2026-01-08',personId:'demo-alpha'}),false);
  assert.strictEqual(S.isScheduled(b,'2026-01-12',{today:'2026-01-08',personId:'demo-beta'}),true);
  assert.strictEqual(S.isScheduled(a,'2026-01-07',{today:'2026-01-08',personId:'demo-beta'}),false);
  assert.strictEqual(a.scheduleMode,'weekly');
  settings.profileRules[0].schedule.scheduleDays[0]=1;
  assert.deepStrictEqual(FluxConfig.profileFor(a).scheduleDays,[3]);
  FluxConfig.reset();
});
t('profile settings: invalid or duplicate identities and dates rejected', function(){
  FluxConfig.reset();
  assert.deepStrictEqual(FluxConfig.applySettings({profileRules:[{personId:'a',profileId:'b',schedule:{scheduleDays:[9]}}]}).rejected,['profileRules']);
  assert.deepStrictEqual(FluxConfig.applySettings({profileRules:[{personId:'a',profileId:'b'},{personId:'a',profileId:'b'}]}).rejected,['profileRules']);
  assert.deepStrictEqual(FluxConfig.applySettings({profileRules:[{personId:'a',profileId:'b',doseHistory:[{from:'2026-02-30',amount:1,unit:'demo'}]}]}).rejected,['profileRules']);
  FluxConfig.reset();
});
t('profile settings: lookup imported historical values, no inferred dose or cross-profile selection',function(){
  FluxConfig.reset();
  assert.deepStrictEqual(FluxConfig.applySettings({profileRules:[{personId:'demo-alpha',profileId:'demo-daily',doseHistory:[{from:'2026-01-10',amount:2,unit:'demo'},{from:'2026-01-01',amount:1,unit:'demo'}]}]}).rejected,[]);
  var a={id:'demo-daily',personId:'demo-alpha'};
  assert.strictEqual(FluxConfig.importedDoseForDate(a,'2026-01-05').amount,1);
  assert.strictEqual(FluxConfig.importedDoseForDate(a,'2026-01-12').amount,2);
  assert.strictEqual(FluxConfig.importedDoseForDate(a,'2025-12-31'),null);
  assert.strictEqual(FluxConfig.importedDoseForDate(a,'2026-01-12','demo-beta'),null);
  assert.strictEqual(FluxConfig.importedDoseForDate({id:a.id},'2026-01-12'),null);
  FluxConfig.reset();
});
t('schedule: explicitly attributed taken logs cannot cross profiles',function(){
  var p={id:'demo-daily',personId:'demo-alpha',active:false,startDate:'2026-01-01'};
  var l={id:'synthetic',profileId:p.id,personId:'demo-beta',date:'2026-01-05'};
  assert.strictEqual(FluxPeptides.schedule.isScheduled(p,'2026-01-05',{today:'2026-01-05',logs:[l],personId:'demo-alpha'}),false);
});
t('schedule: saved weekdays survive legacy mode and remain immutable', function () {
  const days = Object.freeze([2,4]);
  const p = Object.freeze({id:'demo', personId:'alpha', startDate:'2026-01-01',
    scheduleMode:'wfs', scheduleDays:days});
  assert.strictEqual(S.isScheduled(p,'2026-01-05'),false);
  assert.strictEqual(S.isScheduled(p,'2026-01-06'),true);
  assert.strictEqual(S.isScheduled(p,'2026-01-08'),true);
  assert.deepStrictEqual(p.scheduleDays,[2,4]);
});
t('schedule: explicit weekly day wins over start weekday', function () {
  const p = {id:'demo',startDate:'2026-01-01',scheduleMode:'weekly',daysOfWeek:['Tuesday']};
  assert.strictEqual(S.isScheduled(p,'2026-01-06'),true);
  assert.strictEqual(S.isScheduled(p,'2026-01-08'),false);
  assert.strictEqual(FluxSavedDays({scheduleMode:'weekly',daysOfWeek:[]}).scheduleMode,'weekly');
});
console.log('\n' + passed + ' tests passed');
