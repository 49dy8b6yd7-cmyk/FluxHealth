# Flux Health structure

[The public app](README.md) runs from `index.html`. See [architecture](docs/ARCHITECTURE.md) for the runtime boundary. The modular shell remains experimental.

- `index.html` complete standalone application
- `thin-shell.html` module-loading harness with local settings import (not the app)
- `shell-test.html` browser smoke test (synthetic data)
- `js/boot.js` module registry in dependency order, build facts
- `js/core/` generic: config, time, next, merge, privacy
- `js/peptides/` day, helpers, schedule, schedule-ui, tags, dose, catalog (read settings via FluxConfig)
- `js/ui/shell.js` shell markers and cutover blockers
- `data/` public protocol JSON only
- `fixtures/synthetic/` fictional profiles and demo settings
- `tests/run-tests.js` Node tests over the complete modules; `tools/privacy-scan.js` CI privacy gate
- `css/` 14 ordered, extracted stylesheets in extracted-2.01.91/ for integration testing
- `docs/` version record, parity plan, privacy-safe build plan

- tools/split-private-app.py performs reversible extraction to a private ZIP outside the checkout
- .github/workflows/test.yml runs Node, Python, privacy and Chromium checks

Personal settings (time zone, perpetual items, per-compound rules) are imported through `FluxConfig.applySettings`, in the modular harness. The standalone runtime uses its own settings and import logic.
