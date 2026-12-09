# Phase 7 — Wire monolith to schedule module

**Branch:** main  
**Attribution (this pass only):** Grok - dominiquemenchaca1@gmail.com  
**Date:** 2026-12-09

## Done
- Monolith `dpPepScheduled` prefers `FluxPeptides.schedule.isScheduled` when module is loaded
- Inline fallback keeps taken-today override for file:// / offline
- Progressive script tags after React CDN: boot, day, schedule, helpers
- App version **2.01.23**

## Behavior
- Pages: modules load → single source of truth for schedule + Semax taken-today rule
- Offline / missing modules: identical inline logic

## Next
1. CSS extract + QA
2. Thin shell cutover
