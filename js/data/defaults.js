/**
 * Flux Health — default protocols seed (scaffold stub)
 * Index protocols remain primary for dose/cycle. This file will hold the
 * extracted default-protocol catalog in Phase 2 — not live backup data.
 */
(function (global) {
  'use strict';
  global.FluxData = global.FluxData || {};
  global.FluxData.defaults = global.FluxData.defaults || { ready: false, protocols: null };
})(typeof window !== 'undefined' ? window : globalThis);
