# Flux Health — GitHub Pages structure plan

**Branch:** `restructure/phase-1-scaffold`  
**Phase:** 2a extract (data + docs)  
**Attribution (this pass only):** Grok - hart.oracle-06@icloud.com  
**Date:** 2026-12-09

## Goal

Split the ~4 MB monolith `index.html` into a static site suitable for GitHub Pages.

## Tree (current)

```
index.html                 # monolith runtime (unchanged)
css/app.css                # extract in progress
js/boot.js                 # stub
js/peptides/*.js           # stubs
js/ui/*.js                 # stubs
js/data/defaults.js        # Phase 2a: FluxData.defaults.protocols
data/protocols.json        # Phase 2a: raw default protocols JSON
mockup/
STRUCTURE.md
PHASE2.md
README.md
```

## Phases

1. Scaffold — done
2a. Extract default protocols + document CSS extract — **this pass**
2b. Commit full CSS; wire link/script tags without breaking monolith
3. GitHub Pages base paths
4. Parity vs Me / Juana / Merged backups
5. Cut over

## Non-negotiables

Index protocols primary · backup load order · Rule 456 · attribution this-pass-only · Reta photo chart paths
