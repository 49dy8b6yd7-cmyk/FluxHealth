/**
 * Flux Health core: next-upcoming item selection (generic).
 * Picks the chronologically next item that is not done/skipped; never relies on array order.
 * Item shape: { id, name, time:'HH:MM' | timeMin:number, done?, skipped? }
 */
(function (g) {
  'use strict';
  var N = g.FluxNext = g.FluxNext || {};
  function minutes(it) {
    if (typeof it.timeMin === 'number') return it.timeMin;
    return g.FluxTime ? g.FluxTime.parseHM(it.time) : null;
  }
  N.nextUpcoming = function (items, nowMin) {
    var best = null, bestMin = Infinity, bestIdx = -1;
    (items || []).forEach(function (it, i) {
      if (!it || it.done || it.skipped) return;
      var m = minutes(it);
      if (m == null || m < nowMin) return;
      if (m < bestMin || (m === bestMin && i < bestIdx)) { best = it; bestMin = m; bestIdx = i; }
    });
    return best;
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = N;
})(typeof window !== 'undefined' ? window : globalThis);
