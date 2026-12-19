/**
 * Flux Health boot — module registry (Phase 14)
 * Attribution (this pass only): Grok - dominiquemenchaca1@gmail.com; Phase 14 refactor: Perplexity
 */
(function (global) {
  'use strict';
  global.FluxBoot = global.FluxBoot || {};
  global.FluxBoot.phase = 'phase14-core-config-thin-shell-prep';
  global.FluxBoot.runtime = 'monolith';
  /* Dependency order: core first, then peptide modules, then UI. */
  global.FluxBoot.modules = [
    'js/core/config.js',
    'js/core/time.js',
    'js/core/next.js',
    'js/core/merge.js',
    'js/core/privacy.js',
    'js/peptides/catalog.js',
    'js/peptides/day.js',
    'js/peptides/helpers.js',
    'js/peptides/schedule.js',
    'js/peptides/schedule-ui.js',
    'js/peptides/tags.js',
    'js/peptides/dose.js',
    'js/ui/shell.js'
  ];
  /* Build facts (never a claim about the live app's own stamp): */
  global.FluxBoot.versions = {
    liveMonolithBuild: '2.01.88',      /* verified from index.html build meta on main */
    driveAcceptedBuild: '2.01.91',     /* accepted private source; NOT deployed here */
    moduleSetPhase: 14
  };
})(typeof window !== 'undefined' ? window : globalThis);
