# Phase 6 — Schedule predicates module

**Branch:** main  
**Attribution (this pass only):** Grok - dominiquemenchaca1@gmail.com  
**Date:** 2026-12-09

## Done
- `js/peptides/schedule.js` — pure schedule API with taken-today override (Semax)
- Boot registry → phase6-schedule
- Monolith still runtime; inline dpPepScheduled already has same override (2.01.22)

## Next
1. Point monolith dpPepScheduled at FluxPeptides.schedule.isScheduled when present
2. CSS extract + QA
3. Thin shell cutover

## Non-negotiable
Behavior identical. Drive = backup source of truth.
