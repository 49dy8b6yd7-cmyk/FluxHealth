# Phase 2a — Extract (data + CSS offline)

**Date:** 2026-12-09  
**Branch:** `restructure/phase-1-scaffold` (continuing)  
**Attribution (this pass only):** Grok - hart.oracle-06@icloud.com

## Extracted from monolith (local → repo)

| Artifact | Path in repo | Notes |
|----------|----------------|-------|
| Default protocols JSON | `data/protocols.json` | 14 index default peptides |
| Defaults module | `js/data/defaults.js` | Sets `FluxData.defaults.protocols` |
| CSS (full extract) | `css/app.css` | Combined large style blocks (~700KB); may land in follow-up commit if size-limited |

## Still in monolith only
- React app bundle / main logic script (~2MB)
- Version / boot early scripts
- Full HTML shell

## Policy
- Monolith `index.html` remains the runtime until a wired thin shell passes parity with Me/Juana/Merged backups.
- These files are the **source extract**; linking them from index is Phase 2b.

## Protocol keys extracted
BPC-157, TB-500, GHK-Cu, Selank, Semax, SS-31, Adamax, Oxytocin, Kisspeptin, NAD+, KLOW, Tesamorelin, Retatrutide, KPV
