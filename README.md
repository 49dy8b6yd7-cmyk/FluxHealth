# Flux Health

**Live Pages:** https://49dy8b6yd7-cmyk.github.io/FluxHealth/  
**Repo:** https://github.com/49dy8b6yd7-cmyk/FluxHealth

## Versions (verified 2026-12-19)
- Public Pages `main/index.html`: v2.01.97, live build verified.
- Accepted source in Google Drive: v2.01.97.
- Public runtime SHA-256: `e36c03b0c5965a922a15465da48fde09b96c8f4979cf27d35398a4a24374b779`.
- Runtime commit: `7dec4dd8cb25b5a00b5b6287d4c2103777fd8c41`.
- Version details: [docs/VERSION-DISCREPANCY.md](docs/VERSION-DISCREPANCY.md)

## Develop and test
- `npm test` runs the Node tests over the complete modules with synthetic fixtures
- `npm run privacy` scans modules, fixtures, tests, tools, docs, workflow and harness files for identifiers. Legacy index.html and repository history remain outside this scan
- Run npm run test:split with Python 3 and npm run test:browser with Python Playwright and CHROME_BIN set to Chrome. CI runs both on every push and pull request.
- Browser: open `shell-test.html` or `thin-shell.html`

## Data and privacy
The repository and GitHub Pages are intentionally public and must remain public. Keep personal data, canonical backups, and identifiable settings outside the public runtime. Use synthetic data for testing. Fixtures under `fixtures/synthetic/` are fictional.

## Restructure
See [STRUCTURE.md](STRUCTURE.md). The current standalone public runtime incorporates the extracted modules. Full imported-data and device parity remain separate test coverage; preserve modular development history.

## Permanent release rule
Every accepted LOCK or Rule 456 must synchronize Google Drive and the actual public `main/index.html` runtime, including required assets, and verify the deployed Pages version. This is mandatory, including backup-only locks (verify the runtime is already current). Never change repository visibility, publish personal records, or substitute a documentation-only update for a runtime release.
