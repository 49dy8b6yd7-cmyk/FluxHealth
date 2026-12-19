# Flux Health structure (Phase 14)

Runtime: `index.html` monolith (live build 2.01.88). Modules are progressive; thin-shell cutover is NOT done.

- `index.html` live monolith, unchanged
- `thin-shell.html` module-loading harness with local settings import (not the app)
- `shell-test.html` browser smoke test (synthetic data)
- `js/boot.js` module registry in dependency order, build facts
- `js/core/` generic: config, time, next, merge, privacy
- `js/peptides/` day, helpers, schedule, schedule-ui, tags, dose, catalog (read settings via FluxConfig)
- `js/ui/shell.js` shell markers and cutover blockers
- `data/` public protocol JSON only
- `fixtures/synthetic/` fictional profiles and demo settings
- `tests/run-tests.js` Node tests over the complete modules; `tools/privacy-scan.js` CI privacy gate
- `css/` unchanged; extraction waits for browser parity
- `docs/` version record, parity plan, privacy-safe build plan

Personal settings (time zone, perpetual items, per-compound rules) are imported through `FluxConfig.applySettings`, never committed.
