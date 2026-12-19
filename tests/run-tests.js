'use strict';
/* Run: node tests/run-tests.js  (no dependencies). Uses synthetic fixtures only. */
var fs = require('fs'), path = require('path'), assert = require('assert');
var root = path.join(__dirname, '..');
['core/config', 'core/time', 'core/next', 'core/merge', 'core/privacy', 'peptides/schedule'].forEach(function (m) {
  require(path.join(root, 'js', m + '.js'));
});
var alpha = JSON.parse(fs.readFileSync(path.join(root, 'fixtures/synthetic/profile-alpha.json'), 'utf8'));
var beta = JSON.parse(fs.readFileSync(path.join(root, 'fixtures/synthetic/profile-beta.json'), 'utf8'));
var passed = 0;
function t(name, fn) { fn(); passed++; console.log('PASS ' + name); }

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
t('config rejects unknown keys', function () {
  assert.throws(function () { FluxConfig.set('nope', 1); });
});
t('next: chronological, ignores array order and done items', function () {
  var n = FluxNext.nextUpcoming(alpha.today, FluxTime.parseHM('08:00'));
  assert.strictEqual(n.id, 't4');
  assert.strictEqual(FluxNext.nextUpcoming(alpha.today, FluxTime.parseHM('00:00')).id, 't2');
  assert.strictEqual(FluxNext.nextUpcoming(alpha.today, FluxTime.parseHM('22:00')), null);
});
t('next: skipped/done items are not selected', function () {
  var items = [{ id: 'a', time: '10:00', skipped: true }, { id: 'b', time: '11:00' }];
  assert.strictEqual(FluxNext.nextUpcoming(items, 600).id, 'b');
});
t('merge: union keeps unique, drops exact dups, reports conflicts', function () {
  var r = FluxMerge.unionById(alpha.logs, beta.logs);
  assert.strictEqual(r.records.length, 3);
  assert.strictEqual(r.duplicates, 1);
  assert.strictEqual(r.conflicts.length, 1);
  assert.strictEqual(r.conflicts[0].id, 'a-1');
  assert.strictEqual(r.conflicts[0].kept.time, '08:00');
});
t('merge: profile partition never re-attributes', function () {
  var p = FluxMerge.partitionBy(FluxMerge.unionById(alpha.logs, beta.logs).records, 'profileId');
  assert.strictEqual(p['demo-alpha'].length, 2);
  assert.strictEqual(p['demo-beta'].length, 1);
});
t('schedule: daily / weekly / 5on2off / as-needed', function () {
  var S = FluxPeptides.schedule, c = alpha.compounds;
  assert.strictEqual(S.isScheduled(c[0], '2026-03-10', { today: '2026-03-10' }), true);
  assert.strictEqual(S.isScheduled(c[1], '2026-01-12', { today: '2026-03-10' }), true);
  assert.strictEqual(S.isScheduled(c[1], '2026-01-13', { today: '2026-03-10' }), false);
  assert.strictEqual(S.isScheduled(c[2], '2026-01-06', { today: '2026-03-10' }), false);
  assert.strictEqual(S.isScheduled(c[2], '2026-01-02', { today: '2026-03-10' }), true);
  assert.strictEqual(S.isScheduled(c[3], '2026-01-02', { today: '2026-03-10' }), false);
});
t('privacy: scanner flags identifiers, passes synthetic fixtures', function () {
  var hits = FluxPrivacy.scan('contact a.b@example.org or FLUX-HEALTH-BACKUP-ME-1.json');
  assert.ok(hits.some(function (h) { return h.rule === 'email'; }));
  assert.ok(hits.some(function (h) { return h.rule === 'backup-filename'; }));
  assert.strictEqual(FluxPrivacy.scan(JSON.stringify(alpha) + JSON.stringify(beta)).length, 0);
  assert.strictEqual(FluxPrivacy.scan('hello Zed', ['zed']).length, 1);
});
t('privacy: new core modules and fixtures are clean', function () {
  ['js/core/config.js', 'js/core/time.js', 'js/core/next.js', 'js/core/merge.js', 'fixtures/synthetic/profile-alpha.json', 'fixtures/synthetic/profile-beta.json'].forEach(function (f) {
    var hits = FluxPrivacy.scan(fs.readFileSync(path.join(root, f), 'utf8'));
    assert.strictEqual(hits.length, 0, f + ' ' + JSON.stringify(hits));
  });
});
console.log('\n' + passed + ' tests passed');
