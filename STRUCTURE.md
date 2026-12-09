# Flux Health — GitHub Pages structure plan

**Branch:** `restructure/phase-1-scaffold`  
**Pass:** Phase 1 scaffold  
**Attribution (this pass only):** Grok - hart.oracle-06@icloud.com  
**Date:** 2026-12-09

## Goal

Split the ~4 MB monolith `index.html` into a static site suitable for GitHub Pages while preserving:

- Backup import path (Me → Juana → Merged → hard-reload)
- Index-primary dosing
- Rule 456 / Drive hygiene
- Current protocol state from Master Handoff

## Target tree

```
index.html                 # thin shell: chrome + script tags only
css/
  app.css                  # extracted styles
js/
  boot.js                  # version surfaces, recovery, load order
  peptides/
    profiles.js
    logs.js
    vials.js
    schedule.js
    titration.js
  ui/
    home.js
    detail.js
    supply.js
  data/
    defaults.js            # default protocols (index primary)
mockup/
  peptide-detail.html      # detail mockup (from Drive mockup)
STRUCTURE.md
README.md
```

## Phases

1. **Scaffold** (this pass) — folders + stub modules + docs; monolith stays working
2. **Extract** — move CSS, then pure data, then peptide modules without behavior change
3. **Pages** — base href / asset paths for `https://49dy8b6yd7-cmyk.github.io/FluxHealth/`
4. **Parity** — load current Drive backups; confirm actives, Reta paths, supply
5. **Cut over** — Pages is primary open path; Drive still holds backups + 456 emits

## Stub policy

Until Phase 2, `js/**/*.js` and `css/app.css` only export empty or documented placeholders so the tree is real and mergeable. Do not delete or gut `index.html` until extract is parity-tested.
