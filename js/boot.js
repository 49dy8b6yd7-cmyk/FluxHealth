/**
 * Flux Health boot — Pages module registry
 * Attribution (this pass only): Grok - dominiquemenchaca1@gmail.com
 */
(function (global) {
  'use strict';
  global.FluxBoot = global.FluxBoot || {};
  global.FluxBoot.phase = 'phase6-schedule';
  global.FluxBoot.runtime = 'monolith';
  global.FluxBoot.modules = [
    'js/data/defaults.js',
    'js/peptides/catalog.js',
    'js/peptides/day.js',
    'js/peptides/helpers.js',
    'js/peptides/schedule.js',
    'js/ui/shell.js'
  ];
  global.FluxBoot.versionHint = '2.01.22';
})(typeof window !== 'undefined' ? window : globalThis);
