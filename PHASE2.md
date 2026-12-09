# Phase 2 — Extract + wire path

**Date:** 2026-12-09  
**Branch:** `restructure/phase-1-scaffold`  
**Attribution (this pass only):** Grok - hart.oracle-06@icloud.com

## 2a (done)
- Scaffold folders
- Protocol keys + metadata

## 2b (this pass)
- **Full protocol objects** committed as:
  - `data/protocols-part1.json` (BPC-157 … Adamax)
  - `data/protocols-part2.json` (Oxytocin … KPV)
- `js/data/defaults.js` fetches and merges both parts when served over HTTP
- Reta stages in catalog reflect **photo chart** (2→4→6→8→10→12)
- Monolith `index.html` **still the runtime** (no behavior regression)

## Still deferred
- Full CSS blob (~700KB extracted offline) — commit when transport allows or via Git LFS/split
- Thin shell that *replaces* monolith script tags
- GitHub Pages base href
- Parity test vs Me / Juana / Merged backups

## Policy
Index protocols primary · backup load order · Rule 456 · attribution this-pass-only
