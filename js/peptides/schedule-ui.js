/**
 * Flux Health — schedule chip labels (Phase 10)
 * Mirrors Active card pcxDaysLabel compact format. Pure.
 * Attribution (this pass only): Grok - dominiquemenchaca1@gmail.com
 */
(function (global) {
  'use strict';
  global.FluxPeptides = global.FluxPeptides || {};

  var DAY_SHORT = ['Su', 'M', 'T', 'W', 'Th', 'F', 'S'];

  function pepDaysCompact(days) {
    var ds = (days || []).map(Number).filter(function (x) { return x >= 0 && x <= 6; });
    ds.sort(function (a, b) { return a - b; });
    return ds.map(function (d) { return DAY_SHORT[d] || String(d); }).join('\u2013');
  }

  function daysLabel(p) {
    if (!p) return '7d/wk \u00b7 Daily';
    var mode = String(p.scheduleMode || 'daily').toLowerCase();
    if (mode === 'daily') {
      return Number(p.freqDays) > 1 ? ('Every ' + p.freqDays + 'd') : '7d/wk \u00b7 Daily';
    }
    if (mode === 'mwf') return '3d/wk \u00b7 M\u2013W\u2013F';
    if (mode === 'weekly' || mode === 'custom' || mode === 'interval') {
      var ds = (p.scheduleDays || p.daysOfWeek || []).map(Number).filter(function (x) { return x >= 0 && x <= 6; });
      if (ds.length) {
        if (ds.length === 3 && ds.indexOf(1) > -1 && ds.indexOf(3) > -1 && ds.indexOf(5) > -1) return '3d/wk \u00b7 M\u2013W\u2013F';
        if (ds.length === 3 && ds.indexOf(0) > -1 && ds.indexOf(3) > -1 && ds.indexOf(5) > -1) return '3d/wk \u00b7 W\u2013F\u2013Su';
        if (ds.length === 3 && ds.indexOf(2) > -1 && ds.indexOf(4) > -1 && ds.indexOf(6) > -1) return '3d/wk \u00b7 T\u2013Th\u2013S';
        return ds.length + 'd/wk \u00b7 ' + pepDaysCompact(ds);
      }
      if (mode === 'weekly') return '1d/wk';
    }
    if (mode === 'weekdays') {
      var ds2 = (p.scheduleDays || []).map(Number);
      if (!ds2.length || (ds2.length === 5 && [1, 2, 3, 4, 5].every(function (x) { return ds2.indexOf(x) >= 0; }))) {
        return '5d/wk \u00b7 M\u2013F';
      }
      return ds2.length + 'd/wk \u00b7 ' + pepDaysCompact(ds2);
    }
    if (mode === '5on2off') return '5d/wk \u00b7 5 on / 2 off';
    var f = Math.max(1, Number(p.freqDays) || 1);
    return f === 1 ? '7d/wk \u00b7 Daily' : ('Every ' + f + 'd');
  }

  function showOnOffLine(p) {
    if (!p) return false;
    var on = parseInt(p.cycleOnDays, 10);
    var off = parseInt(p.cycleOffDays, 10);
    if (!(on > 0 && off > 0)) return false;
    var mode = String(p.scheduleMode || '').toLowerCase();
    var span = on + off;
    var cd = Number(p.cycleDurationDays) || 0;
    if (cd > 0 && on >= cd) return false;
    if (span > 16 && mode !== '5on2off') return false;
    return true;
  }

  global.FluxPeptides.scheduleUi = {
    daysLabel: daysLabel,
    pepDaysCompact: pepDaysCompact,
    showOnOffLine: showOnOffLine
  };
})(typeof window !== 'undefined' ? window : globalThis);
