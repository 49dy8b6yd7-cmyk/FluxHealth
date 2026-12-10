/**
 * Flux Health boot — Pages module registry
 * Attribution (this pass only): Grok - dominiquemenchaca1@gmail.com
 */
(function (global) {
  'use strict';
  global.FluxBoot = global.FluxBoot || {};
  global.FluxBoot.phase = 'phase10-dose-schedule-ui';
  global.FluxBoot.runtime = 'monolith';
  global.FluxBoot.modules = [
    'js/peptides/catalog.js',
    'js/peptides/day.js',
    'js/peptides/helpers.js',
    'js/peptides/schedule.js',
    'js/peptides/schedule-ui.js',
    'js/peptides/tags.js',
    'js/peptides/dose.js',
    'js/ui/shell.js'
  ];
  global.FluxBoot.versionHint = '2.01.29';
})(typeof window !== 'undefined' ? window : globalThis);
