# Flux Health GitHub architecture (REPO-04 / DEV-03)

Status: monolith index.html is live; modules are progressive scaffolding. Thin-shell cutover is NOT done.

Layout
- index.html: live monolith (unchanged by this branch)
- shell-test.html: module smoke checks
- js/boot.js, js/ui/shell.js: boot and shell scaffolding
- js/peptides/{catalog,day,dose,helpers,schedule,schedule-ui,tags}.js: extracted peptide modules (Phases 2-10)
- js/data/: static non-private data helpers
- data/protocols*.json: public protocol definitions only
- css/: 14 extracted stylesheets under extracted-2.01.91/
- docs/: architecture, parity plan, version record

Rules
- Monolith stays live; modules load progressively and must prefer-hook without replacing monolith behavior.
- No private health data, individual or merged backups or sensitive info in this repository (see .gitignore).
- Thin-shell cutover happens last, only after exact-byte transfer and runtime parity pass.
- Drive is the source of truth for the accepted app and canonical data.
