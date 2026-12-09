/**
 * Flux Health — peptide protocol catalog module
 * Loads data/protocols-part1.json + part2.json and merges.
 * Safe parallel to monolith (does not replace runtime until wired).
 * Attribution (this pass only): Grok - dominiquemenchaca1@gmail.com
 */
(function (global) {
  'use strict';
  global.FluxPeptides = global.FluxPeptides || {};
  var api = {
    ready: false,
    paths: ['data/protocols-part1.json', 'data/protocols-part2.json'],
    protocols: null,
    error: null
  };
  global.FluxPeptides.catalog = api;

  function mergeParts(parts) {
    var out = {};
    (parts || []).forEach(function (part) {
      if (!part) return;
      Object.keys(part).forEach(function (k) {
        if (k === '_meta') return;
        out[k] = part[k];
      });
    });
    return out;
  }

  api.load = function () {
    if (typeof fetch !== 'function') {
      api.error = 'fetch unavailable';
      return Promise.resolve(api);
    }
    return Promise.all(api.paths.map(function (p) {
      return fetch(p, { cache: 'no-cache' }).then(function (r) {
        if (!r.ok) throw new Error(p + ' ' + r.status);
        return r.json();
      });
    })).then(function (parts) {
      api.protocols = mergeParts(parts);
      api.ready = true;
      api.error = null;
      return api;
    }).catch(function (e) {
      api.error = (e && e.message) ? e.message : String(e);
      api.ready = false;
      return api;
    });
  };

  try { api.load(); } catch (e) {}
})(typeof window !== 'undefined' ? window : globalThis);
