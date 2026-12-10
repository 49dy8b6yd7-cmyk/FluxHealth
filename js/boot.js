/**
 * Flux Health boot — Pages module registry
 * Attribution (this pass only): Grok - dominiquemenchaca1@gmail.com
 */
(function (global) {
  'use strict';
  global.FluxBoot = global.FluxBoot || {};
  global.FluxBoot.phase = 'phase9-tags-day';
  global.FluxBoot.runtime = 'monolith';
  global.FluxBoot.modules = [
    'js/data/defaults.js',
    'js/peptides/catalog.js',
    'js/peptides/day.js',
    'js/peptides/helpers.js',
    'js/peptides/schedule.js',
    'js/peptides/tags.js',
    'js/ui/shell.js'
  ];
  global.FluxBoot.versionHint = '2.01.27';
})(typeof window !== 'undefined' ? window : globalThis);
