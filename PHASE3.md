# Phase 3 — GitHub Pages

**Date:** 2026-12-09  
**Branch:** `restructure/phase-1-scaffold`  
**Attribution (this pass only):** Grok - hart.oracle-06@icloud.com

## Pages URL (after enable)

https://49dy8b6yd7-cmyk.github.io/FluxHealth/

## Enable Pages (one-time in GitHub UI)

1. Repo **Settings → Pages**
2. Build and deployment: **Deploy from a branch**
3. Branch: `restructure/phase-1-scaffold` (or `main` after merge) · folder **/ (root)**
4. Save — wait 1–2 minutes for first deploy

## What works on Pages today

| Path | Purpose |
|------|---------|
| `/` or `/index.html` | Full **monolith** app (same as Drive) |
| `/catalog.html` | Test page: fetches protocol part1+part2 via `js/data/defaults.js` |
| `/data/protocols-*.json` | Static protocol catalog |
| `/js/data/defaults.js` | Merge loader |

## Base path

Project site base is `/FluxHealth/`. Relative paths (`data/...`, `js/...`) work when pages are opened from the site root. `catalog.html` uses relative fetches.

## Still deferred

- CSS chunk commits (~700KB extract offline)
- Thin shell replacing monolith script tags
- Merge branch → `main` when you want Pages on default branch
- Full backup parity test on Pages URL

## Non-negotiables (unchanged)

Index protocols primary · Me→Juana→Merged load · Rule 456 · attribution this-pass-only · Reta photo chart
