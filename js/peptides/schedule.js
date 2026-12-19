/**
 * Flux Health — schedule predicates (Phase 6 extract; Phase 14: no hard-coded personal logic)
 * Pure helpers for "is this peptide on today's Home/Daily list?"
 * Perpetual items come from p.perpetual / p.noEndDate or FluxConfig.perpetualIds (imported settings).
 * Time zone comes from FluxConfig.
 * Attribution (this pass only): Grok; Phase 14 refactor: Perplexity
 */
(function (global) {
  'use strict';
  global.FluxPeptides = global.FluxPeptides || {};

  function zone() {
    try { if (global.FluxConfig) return global.FluxConfig.timeZone(); } catch (e) {}
    try { return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'; } catch (e2) { return 'UTC'; }
  }

  function isPerpetual(p) {
    if (!p) return false;
    if (p.perpetual === true || p.noEndDate === true) return true;
    try { return !!(global.FluxConfig && global.FluxConfig.isPerpetual(p.id)); } catch (e) { return false; }
  }

  function parseDate(ds) {
    if (!ds) return null;
    var a = String(ds).slice(0, 10).split('-').map(Number);
    return a.length === 3 ? new Date(a[0], a[1] - 1, a[2]) : null;
  }

  function daysBetween(a, b) {
    return Math.floor((b.getTime() - a.getTime()) / 86400000);
  }

  function defaultLogDay(l) {
    if (typeof global.fluxLogDay === 'function') {
      try { return global.fluxLogDay(l); } catch (e) {}
    }
    if (global.FluxPeptides.day && typeof global.FluxPeptides.day.logDay === 'function') {
      try { return global.FluxPeptides.day.logDay(l); } catch (e) {}
    }
    try {
      var raw = String((l && (l.date || l.loggedAt || l.time)) || '');
      if (raw && raw.indexOf('T') >= 0) {
        var d = new Date(raw);
        if (!isNaN(d.getTime())) {
          return d.toLocaleDateString('en-CA', { timeZone: zone() });
        }
      }
      if (/^\d{4}-\d{2}-\d{2}/.test(raw)) return raw.slice(0, 10);
    } catch (e) {}
    return '';
  }

  function todayLocal() {
    try {
      return new Date().toLocaleDateString('en-CA', { timeZone: zone() });
    } catch (e) {
      var d = new Date();
      return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    }
  }

  function hasTakenLogOnDay(p, ds, logs, logDayFn) {
    if (!p || !ds) return false;
    var list = logs || [];
    var dayFn = logDayFn || defaultLogDay;
    var pid = String(p.id || '');
    for (var i = 0; i < list.length; i++) {
      var l = list[i];
      if (!l || l.skipped === true || l.skip === true) continue;
      if (String(l.status || '').toLowerCase() === 'skipped') continue;
      if (String(l.profileId) !== pid && String(l.peptideId) !== pid) continue;
      if (p.personId && l.personId && String(p.personId)!==String(l.personId)) continue;
      if (dayFn(l) === ds) return true;
    }
    return false;
  }

  function isScheduled(p, ds, opts) {
    opts = opts || {};
    if (!p || p.paused) return false;
    if (opts.personId && p.personId && String(opts.personId)!==String(p.personId)) return false;
    if (global.FluxConfig && typeof global.FluxConfig.profileFor==='function') p=global.FluxConfig.profileFor(p,opts.personId);

    if (global.FluxSavedDays) p = global.FluxSavedDays(p);
    var today = opts.today || todayLocal();
    var logs = opts.logs || [];
    var logDayFn = opts.logDay || defaultLogDay;

    if (ds === today && hasTakenLogOnDay(p, ds, logs, logDayFn)) {
      return true;
    }

    if (p.active === false) return false;
    if (!p.startDate) return false;

    var st = parseDate(p.startDate);
    var dd = parseDate(ds);
    if (!st || !dd || dd < st) return false;

    var perpetual = isPerpetual(p);

    if (p.endedAt && !perpetual) {
      var ended = new Date(p.endedAt);
      if (!isNaN(ended.getTime()) && ended >= st) {
        if (dd > ended) return false;
      }
    }

    var cd = Number(p.cycleDurationDays) || 0;
    if (perpetual) cd = 0;
    if (cd > 0 && p.cycleAutoDeactivate !== false) {
      var end = new Date(st.getTime());
      end.setDate(end.getDate() + cd - 1);
      if (dd > end) return false;
    }

    var mode = String(p.scheduleMode || 'daily').toLowerCase();
    var dow = dd.getDay();

    if (mode === '5on2off') {
      var d52 = daysBetween(st, dd);
      var on5 = Number(p.daysOn) || 5;
      var off2 = Number(p.daysOff) || 2;
      var span = Math.max(1, on5 + off2);
      var onC = Number(p.cycleOnDays || 0);
      var offC = Number(p.cycleOffDays || 0);
      if (onC > 0 && offC > 0) {
        var dayC = daysBetween(st, dd);
        if ((dayC % (onC + offC)) >= onC) return false;
      }
      return d52 >= 0 && (d52 % span) < on5;
    }

    var on = Number(p.cycleOnDays || 0);
    var off = Number(p.cycleOffDays || 0);
    if (on > 0 && off > 0) {
      var day = daysBetween(st, dd);
      if ((day % (on + off)) >= on) return false;
    }

    if (mode === 'daily') return true;
    if (mode === 'mwf') return [1, 3, 5].indexOf(dow) > -1;
    if (mode === 'weekly') {
      return dow === st.getDay();
    }
    if (mode === 'weekdays') {
      var days = (p.scheduleDays || []).map(Number);
      if (!days.length) return dow >= 1 && dow <= 5;
      return days.indexOf(dow) > -1;
    }
    if (mode === 'as_needed' || mode === 'as-needed' || mode === 'prn' || mode === 'flexible') {
      return false;
    }
    var interval = Math.max(1, Number(p.freqDays) || 1);
    return daysBetween(st, dd) % interval === 0;
  }

  function profilesForDay(profiles, ds, opts) {
    opts = opts || {};
    var today = opts.today || todayLocal();
    var logs = opts.logs || [];
    var personId = opts.personId || null;
    var list = profiles || [];
    var out = [];
    for (var i = 0; i < list.length; i++) {
      var p = list[i];
      if (!p || p.paused || !p.startDate) continue;
      if (personId && p.personId && String(p.personId) !== String(personId)) continue;
      if (p.active !== false) {
        out.push(p);
        continue;
      }
      if (ds === today && hasTakenLogOnDay(p, ds, logs, opts.logDay)) {
        out.push(p);
      }
    }
    return out;
  }

  global.FluxPeptides.schedule = {
    parseDate: parseDate,
    daysBetween: daysBetween,
    todayLocal: todayLocal,
    todayPacific: todayLocal, /* legacy name kept for compatibility; zone now comes from FluxConfig */
    isPerpetual: isPerpetual,
    hasTakenLogOnDay: hasTakenLogOnDay,
    isScheduled: isScheduled,
    profilesForDay: profilesForDay,
    takenTodayRule: 'homepage-deactivated-with-taken-log-stays-full-day'
  };
})(typeof window !== 'undefined' ? window : globalThis);
