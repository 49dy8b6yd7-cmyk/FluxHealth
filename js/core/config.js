/**
 * Flux Health core config (generic). Holds runtime settings that must not be hard-coded in source.
 * Personal values (time zone, perpetual items, per-compound rules) come from the user or an
 * imported backup via applySettings(); nothing personal ships in public source.
 */
(function (g) {
  'use strict';
  var C = g.FluxConfig = g.FluxConfig || {};
  var s = { timeZone: null, perpetualIds: [], compoundRules: [] };
  var compiled = [];

  C.get = function (k) { return s[k]; };
  C.set = function (k, v) {
    if (!Object.prototype.hasOwnProperty.call(s, k)) throw new Error('unknown config key: ' + k);
    s[k] = v;
    if (k === 'compoundRules') compile();
  };
  C.timeZone = function () {
    if (s.timeZone) return s.timeZone;
    try { return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'; } catch (e) { return 'UTC'; }
  };
  C.isPerpetual = function (id) { return s.perpetualIds.indexOf(String(id)) > -1; };

  function compile() {
    compiled = [];
    (s.compoundRules || []).forEach(function (r) {
      try { compiled.push({ re: new RegExp(r.match, 'i'), rule: r }); } catch (e) {}
    });
  }
  /* First rule whose pattern matches the compound id or name; null if none. */
  C.ruleFor = function (p) {
    if (!p || !compiled.length) return null;
    var id = String(p.id || ''), nm = String(p.name || p.canonicalName || '');
    for (var i = 0; i < compiled.length; i++) {
      if (compiled[i].re.test(id) || compiled[i].re.test(nm)) return compiled[i].rule;
    }
    return null;
  };
  /* Apply an imported settings object. Unknown or invalid keys are rejected, never applied. */
  C.applySettings = function (obj) {
    var res = { applied: [], rejected: [] };
    obj = obj || {};
    Object.keys(obj).forEach(function (k) {
      var v = obj[k], ok = false;
      if (k === 'timeZone') {
        ok = v === null || (typeof v === 'string' && (function () {
          try { new Intl.DateTimeFormat('en-CA', { timeZone: v }); return true; } catch (e) { return false; }
        })());
      } else if (k === 'perpetualIds') {
        ok = Array.isArray(v) && v.every(function (x) { return typeof x === 'string'; });
      } else if (k === 'compoundRules') {
        ok = Array.isArray(v) && v.every(function (r) {
          if (!r || typeof r.match !== 'string') return false;
          try { new RegExp(r.match, 'i'); return true; } catch (e) { return false; }
        });
      }
      if (ok) { s[k] = v; res.applied.push(k); } else res.rejected.push(k);
    });
    compile();
    return res;
  };
  C.reset = function () { s = { timeZone: null, perpetualIds: [], compoundRules: [] }; compile(); };
  if (typeof module !== 'undefined' && module.exports) module.exports = C;
})(typeof window !== 'undefined' ? window : globalThis);
