/**
 * Flux Health — log-day helpers (Phase 4/9, Phase 14: time zone from FluxConfig)
 * Attribution (this pass only): Grok - dominiquemenchaca1@gmail.com; Phase 14 refactor: Perplexity
 */
(function (global) {
  'use strict';
  global.FluxPeptides = global.FluxPeptides || {};

  function zone() {
    try { if (global.FluxConfig) return global.FluxConfig.timeZone(); } catch (e) {}
    try { return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'; } catch (e2) { return 'UTC'; }
  }

  function todayLocal() {
    try {
      return new Date().toLocaleDateString('en-CA', { timeZone: zone() });
    } catch (e) {
      var d = new Date();
      return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    }
  }

  function logDay(l) {
    if (!l) return '';
    try {
      if (l.localDate) return String(l.localDate).slice(0, 10);
      if (l.dateLocal) return String(l.dateLocal).slice(0, 10);
    } catch (e) {}
    try {
      if (typeof global.fluxLogDay === 'function' && global.fluxLogDay !== logDay) {
        var v = global.fluxLogDay(l);
        if (v) return String(v).slice(0, 10);
      }
    } catch (e2) {}
    try {
      var raw = String(l.date || l.loggedAt || l.time || '');
      if (raw && raw.indexOf('T') >= 0) {
        var d = new Date(raw);
        if (!isNaN(d.getTime())) {
          return d.toLocaleDateString('en-CA', { timeZone: zone() });
        }
      }
      if (/^\d{4}-\d{2}-\d{2}/.test(raw)) return raw.slice(0, 10);
    } catch (e3) {}
    return '';
  }

  function isTakenLog(l) {
    if (!l) return false;
    if (l.skipped === true || l.skip === true) return false;
    if (String(l.status || '').toLowerCase() === 'skipped') return false;
    return true;
  }

  function hasTakenOnDay(peptideId, ds, logs) {
    var pid = String(peptideId || '');
    var list = logs || [];
    for (var i = 0; i < list.length; i++) {
      var l = list[i];
      if (!isTakenLog(l)) continue;
      if (String(l.profileId) !== pid && String(l.peptideId) !== pid) continue;
      if (logDay(l) === ds) return true;
    }
    return false;
  }

  global.FluxPeptides.day = {
    todayLocal: todayLocal,
    todayPacific: todayLocal, /* legacy name kept for compatibility; zone now comes from FluxConfig */
    logDay: logDay,
    isTakenLog: isTakenLog,
    hasTakenOnDay: hasTakenOnDay
  };

  if (typeof global.fluxLogDay !== 'function') {
    global.fluxLogDay = logDay;
  }
})(typeof window !== 'undefined' ? window : globalThis);
