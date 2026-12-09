/**
 * Flux Health — Pacific calendar-day helpers for dose logs
 * Mirrors monolith fluxLogDay behavior (America/Los_Angeles).
 * Attribution (this pass only): Grok - dominiquemenchaca1@gmail.com
 */
(function (global) {
  'use strict';
  global.FluxPeptides = global.FluxPeptides || {};

  function todayStr(d) {
    var dt = d || new Date();
    return dt.getFullYear() + '-' + String(dt.getMonth() + 1).padStart(2, '0') + '-' + String(dt.getDate()).padStart(2, '0');
  }

  function logDay(l) {
    if (!l) return '';
    try {
      if (l.localDate) return String(l.localDate).slice(0, 10);
      if (l.dateLocal) return String(l.dateLocal).slice(0, 10);
      var raw = String(l.date || l.loggedAt || l.time || '');
      if (raw && raw.indexOf('T') >= 0) {
        var d = new Date(raw);
        if (!isNaN(d.getTime())) {
          return d.toLocaleDateString('en-CA', { timeZone: 'America/Los_Angeles' });
        }
      }
      if (/^\d{4}-\d{2}-\d{2}/.test(raw)) return raw.slice(0, 10);
      return todayStr(new Date(l.date || l.loggedAt || Date.now()));
    } catch (e) {
      try { return todayStr(new Date(l.date || l.loggedAt)); } catch (e2) { return ''; }
    }
  }

  function isTakenToday(log, todayPacific) {
    if (!log || log.skipped === true || log.skip === true) return false;
    if (String(log.status || '').toLowerCase() === 'skipped') return false;
    var day = todayPacific || null;
    try {
      day = day || new Date().toLocaleDateString('en-CA', { timeZone: 'America/Los_Angeles' });
    } catch (e) {}
    return logDay(log) === day;
  }

  global.FluxPeptides.day = {
    todayStr: todayStr,
    logDay: logDay,
    isTakenToday: isTakenToday,
    timeZone: 'America/Los_Angeles'
  };

  if (typeof global.fluxLogDay !== 'function') {
    global.fluxLogDay = logDay;
  }
})(typeof window !== 'undefined' ? window : globalThis);
