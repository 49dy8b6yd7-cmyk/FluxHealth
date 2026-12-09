/**
 * Flux Health — default protocols module (Phase 2b)
 * Fetches data/protocols-part1.json + part2.json and merges when available.
 * Monolith remains runtime authority until thin-shell cutover.
 * Attribution (this pass only): Grok - hart.oracle-06@icloud.com
 */
(function (global) {
  'use strict';
  global.FluxData = global.FluxData || {};
  var defaults = {
    ready: false,
    source: 'phase-2b',
    catalogPaths: ['data/protocols-part1.json', 'data/protocols-part2.json'],
    protocols: null
  };
  global.FluxData.defaults = defaults;

  function mergeParts(a, b) {
    var out = {};
    [a, b].forEach(function (part) {
      if (!part || typeof part !== 'object') return;
      Object.keys(part).forEach(function (k) {
        if (k === '_meta') return;
        out[k] = part[k];
      });
    });
    return out;
  }

  try {
    if (typeof fetch === 'function') {
      Promise.all(
        defaults.catalogPaths.map(function (p) {
          return fetch(p, { cache: 'no-cache' }).then(function (r) {
            return r.ok ? r.json() : null;
          });
        })
      ).then(function (parts) {
        var merged = mergeParts(parts[0], parts[1]);
        if (Object.keys(merged).length) {
          defaults.protocols = merged;
          defaults.ready = true;
        }
      }).catch(function () {});
    }
  } catch (e) {}
})(typeof window !== 'undefined' ? window : globalThis);
