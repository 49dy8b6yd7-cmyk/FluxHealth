'use strict';
/* Usage: node tools/privacy-scan.js <file-or-dir> [...]   Optional private denylist: FLUX_DENYLIST=name1,name2 */
var fs = require('fs'), path = require('path');
require(path.join(__dirname, '..', 'js', 'core', 'privacy.js'));
var deny = (process.env.FLUX_DENYLIST || '').split(',').filter(Boolean);
var bad = 0;
function walk(p) {
  var st = fs.statSync(p);
  if (st.isDirectory()) { fs.readdirSync(p).forEach(function (f) { walk(path.join(p, f)); }); return; }
  if (!/\.(js|json|html|css|md)$/.test(p)) return;
  var txt = fs.readFileSync(p, 'utf8').split('\n').filter(function (l) { return !/Attribution/.test(l); }).join('\n');
  var hits = FluxPrivacy.scan(txt, deny);
  if (hits.length) { bad++; console.log('FLAG ' + p + ' ' + hits.map(function (h) { return h.rule + 'x' + h.count; }).join(',')); }
}
process.argv.slice(2).forEach(walk);
console.log(bad ? bad + ' file(s) flagged' : 'clean');
process.exit(bad ? 1 : 0);
