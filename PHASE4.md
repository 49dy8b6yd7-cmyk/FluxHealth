# Phase 4 — Module scaffold (peptides / ui)

**Branch:** main  
**Attribution (this pass only):** Grok - dominiquemenchaca1@gmail.com  
**Date:** 2026-12-09

## Goal
Thin-shell split toward `js/peptides`, `js/ui`, `css` while **keeping behavior identical**. Monolith `index.html` remains the runtime.

## Done this phase
- `js/peptides/catalog.js` — protocol JSON merge loader
- `js/peptides/day.js` — Pacific `logDay` / taken-today helpers (mirrors monolith `fluxLogDay`)
- `js/ui/shell.js` — shell registry markers
- `js/boot.js` — module registry phase4
- `css/app.css` — entry placeholder
- Live Pages still serves monolith `/index.html` (2.01.21)

## Not done (next)
- Wire monolith to optionally consume `FluxPeptides.day` / catalog without dual logic
- Extract Active card / Daily Protocol pure helpers into `js/peptides/`
- Move large CSS blocks into `css/` with visual parity QA
- True thin `index.html` shell that only loads modules (last step)

## Non-negotiable
Behavior identical to monolith. Drive remains source of truth for backups. Safe version bumps only on the four constants.
