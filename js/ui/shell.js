/**
 * Flux Health — UI shell markers for thin-shell split
 * Runtime remains the monolith index.html until full wire-up.
 * Attribution (this pass only): Grok - dominiquemenchaca1@gmail.com
 */
(function (global) {
  'use strict';
  global.FluxUI = global.FluxUI || {};
  global.FluxUI.shell = {
    phase: 'phase4-scaffold',
    runtime: 'monolith',
    modules: {
      peptidesCatalog: 'js/peptides/catalog.js',
      peptidesDay: 'js/peptides/day.js',
      uiShell: 'js/ui/shell.js',
      css: 'css/app.css'
    },
    note: 'Monolith owns UI. Modules are progressive extraction targets.'
  };
})(typeof window !== 'undefined' ? window : globalThis);
