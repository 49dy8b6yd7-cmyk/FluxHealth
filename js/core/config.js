/**
 * Flux Health core config (generic). Holds runtime settings that must not be hard-coded in source.
 * Personal values (time zone, perpetual items, per-compound rules) come from the user or an
 * imported backup via applySettings(); nothing personal ships in public source.
 */
(function (g) {
  'use strict';
  var C = g.FluxConfig = g.FluxConfig || {};
  var s = { timeZone: null, perpetualIds: [], compoundRules: [], profileRules: [] };
  var compiled = [];

  C.get = function (k) { return s[k]; };
  C.set = function (k, v) {
    if (!Object.prototype.hasOwnProperty.call(s, k)) throw new Error('unknown config key: ' + k);
    var input = {}; input[k] = v;
    if (C.applySettings(input).rejected.length) throw new Error('invalid config value: ' + k);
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
  /* A profile rule requires BOTH stable person and profile identifiers. It cannot
   * accidentally apply a household member's settings to the active profile. */
  function isoDate(v) {
    if (typeof v !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
    var d = new Date(v + 'T00:00:00Z');
    return !isNaN(d.getTime()) && d.toISOString().slice(0,10) === v;
  }
  function validProfileRule(r) {
    if (!r || typeof r.personId !== 'string' || !r.personId.trim() ||
        typeof r.profileId !== 'string' || !r.profileId.trim()) return false;
    if (!Object.keys(r).every(function(k){return ['personId','profileId','schedule','doseHistory'].indexOf(k)>=0;})) return false;
    if (r.schedule != null) {
      if (!r.schedule || typeof r.schedule !== 'object' || Array.isArray(r.schedule)) return false;
      if (!Object.keys(r.schedule).every(function(k){
        var v=r.schedule[k];
        if (k==='scheduleMode') return ['daily','mwf','weekly','weekdays','5on2off','as_needed','as-needed','prn','flexible','interval','custom'].indexOf(v)>=0;
        if (k==='scheduleDays'||k==='daysOfWeek') return Array.isArray(v)&&v.every(function(n){return Number.isInteger(n)&&n>=0&&n<=6;});
        if (['freqDays','daysOn','daysOff','cycleOnDays','cycleOffDays','cycleDurationDays'].indexOf(k)>=0) return Number.isInteger(v)&&v>=0&&v<=36500&&(k!=='freqDays'||v>0);
        if (['perpetual','noEndDate','cycleAutoDeactivate'].indexOf(k)>=0) return typeof v==='boolean';
        return false;
      })) return false;
    }
    if (r.doseHistory != null) {
      if (!Array.isArray(r.doseHistory)) return false;
      var dates=Object.create(null);
      if (!r.doseHistory.every(function(d){
        if (!d || !Object.keys(d).every(function(k){return ['from','amount','unit'].indexOf(k)>=0;}) ||
            !isoDate(d.from)||dates[d.from] || !['number','string'].includes(typeof d.amount) ||
            String(d.amount).trim()==='' || !isFinite(Number(d.amount)) || Number(d.amount)<0 ||
            typeof d.unit!=='string'||!d.unit.trim()) return false;
        dates[d.from]=true; return true;
      })) return false;
    }
    return true;
  }
  function profileRule(p, owner) {
    if (!p || !p.id || !p.personId) return null;
    if (owner != null && String(owner)!==String(p.personId)) return null;
    return s.profileRules.find(function(r){return r.personId===String(p.personId)&&r.profileId===String(p.id);})||null;
  }
  C.profileFor = function(p, owner) {
    var r=profileRule(p,owner);
    return r&&r.schedule?Object.assign({},p,JSON.parse(JSON.stringify(r.schedule))):p;
  };
  /* Lookup imported historical values only; never infer, titrate or manufacture a dose. */
  C.importedDoseForDate = function(p,date,owner) {
    if (!isoDate(date)) return null;
    var r=profileRule(p,owner), winner=null;
    if (!r || !r.doseHistory) return null;
    r.doseHistory.forEach(function(d){if(d.from<=date&&(!winner||d.from>winner.from))winner=d;});
    return winner?{amount:winner.amount,unit:winner.unit,from:winner.from,source:'imported-profile-settings'}:null;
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
      if (k === 'profileRules') {
        var keys=Object.create(null);
        ok=Array.isArray(v)&&v.every(function(r){
          if(!validProfileRule(r))return false;
          var key=JSON.stringify([r.personId,r.profileId]);if(keys[key])return false;keys[key]=true;return true;
        });
      }
      if (ok) { s[k] = JSON.parse(JSON.stringify(v)); res.applied.push(k); } else res.rejected.push(k);
    });
    compile();
    return res;
  };
  C.reset = function () { s = { timeZone: null, perpetualIds: [], compoundRules: [], profileRules: [] }; compile(); };
  if (typeof module !== 'undefined' && module.exports) module.exports = C;
})(typeof window !== 'undefined' ? window : globalThis);
