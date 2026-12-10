/**
 * Flux Health — dose label helpers (Phase 10)
 * Pure formatting only. Progressive: does not override monolith.
 * Attribution (this pass only): Grok - dominiquemenchaca1@gmail.com
 */
(function (global) {
  'use strict';
  global.FluxPeptides = global.FluxPeptides || {};

  function asNumber(v, fallback) {
    var n = Number(v);
    return isFinite(n) ? n : (fallback != null ? fallback : 0);
  }

  function unitsLabel(amount, unit) {
    var a = asNumber(amount, 0);
    var u = String(unit || 'units').toLowerCase();
    if (u === 'u' || u === 'unit' || u === 'units') {
      return a + ' Units';
    }
    return a + ' ' + (unit || 'units');
  }

  function mcgFromUnits(units, mcgPerUnit) {
    return asNumber(units) * asNumber(mcgPerUnit, 0);
  }

  function mgFromMcg(mcg) {
    return asNumber(mcg) / 1000;
  }

  function doseSummary(opts) {
    opts = opts || {};
    var units = asNumber(opts.units != null ? opts.units : opts.amount, 0);
    var unit = opts.unit || 'units';
    var mcg = opts.mcg != null ? asNumber(opts.mcg) : null;
    var mg = opts.mg != null ? asNumber(opts.mg) : null;
    if (mcg == null && opts.mcgPerUnit != null) mcg = mcgFromUnits(units, opts.mcgPerUnit);
    if (mg == null && mcg != null) mg = mgFromMcg(mcg);
    var head = unitsLabel(units, unit);
    var parts = [];
    if (mg != null && isFinite(mg) && mg > 0) {
      var mgStr = (Math.round(mg * 10000) / 10000).toString();
      parts.push(mgStr + ' mg');
    }
    if (mcg != null && isFinite(mcg) && mcg > 0) {
      var mcgStr = mcg >= 100 ? String(Math.round(mcg)) : String(Math.round(mcg * 10) / 10);
      parts.push(mcgStr + ' mcg');
    }
    if (!parts.length) return head;
    return head + ' (' + parts.join(' \u00b7 ') + ')';
  }

  global.FluxPeptides.dose = {
    asNumber: asNumber,
    unitsLabel: unitsLabel,
    mcgFromUnits: mcgFromUnits,
    mgFromMcg: mgFromMcg,
    doseSummary: doseSummary
  };
})(typeof window !== 'undefined' ? window : globalThis);
