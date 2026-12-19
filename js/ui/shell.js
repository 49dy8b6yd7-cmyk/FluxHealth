/**
 * Flux Health — UI shell markers for thin-shell split (Phase 14)
 * Runtime remains the monolith index.html until verified parity. thin-shell.html is a harness only.
 * Attribution (this pass only): Grok - dominiquemenchaca1@gmail.com; Phase 14 refactor: Perplexity
 */
(function (global) {
  'use strict';
  global.FluxUI = global.FluxUI || {};
  global.FluxUI.shell = {
    phase: 'phase14-thin-shell-prep',
    runtime: 'monolith',
    cutoverReady: false,
    cutoverBlockers: ['exact-byte privacy-safe v2.01.91 derived build', 'browser parity verification', 'CSS extraction verification'],
    modules: global.FluxBoot ? global.FluxBoot.modules : [],
    note: 'Monolith owns UI. Modules are progressive extraction targets. Personal settings are imported, never in source.'
  };
})(typeof window !== 'undefined' ? window : globalThis);
