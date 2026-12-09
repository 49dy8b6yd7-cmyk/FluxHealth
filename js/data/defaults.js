/**
 * Flux Health — default protocols (Phase 2a extract)
 * Full catalog: data/protocols.json
 * Runtime still uses monolith embedded JSON until Phase 2b wire-up.
 * Attribution (this pass only): Grok - hart.oracle-06@icloud.com
 */
(function (global) {
  'use strict';
  global.FluxData = global.FluxData || {};
  global.FluxData.defaults = {
    ready: true,
    source: 'extracted-from-monolith-phase-2a',
    catalogPath: 'data/protocols.json',
    protocols: null,
    note: 'Populate from data/protocols.json in Phase 2b; monolith remains authoritative for runtime.'
  };
})(typeof window !== 'undefined' ? window : globalThis);
