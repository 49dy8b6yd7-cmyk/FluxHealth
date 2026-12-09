/**
 * Flux Health boot — Pages module registry
 * Attribution (this pass only): Grok - dominiquemenchaca1@gmail.com
 */
(function (global) {
  'use strict';
  global.FluxBoot = global.FluxBoot || {};
  global.FluxBoot.phase = 'phase7-wire-schedule';
  global.FluxBoot.runtime = 'monolith';
  global.FluxBoot.modules = [
    'js/data/defaults.js',
    'js/peptides/catalog.js',
    'js/peptides/day.js',
    'js/peptides/helpers.js',
    'js/peptides/schedule.js',
    'js/ui/shell.js'
  ];
  global.FluxBoot.versionHint = '2.01.23';
})(typeof window !== 'undefined' ? window : globalThis);
