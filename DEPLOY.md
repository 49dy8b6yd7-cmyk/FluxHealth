# Public deployment and recovery

The [full app](https://49dy8b6yd7-cmyk.github.io/FluxHealth/) is served from `main/index.html`. The December 29 restoration shipped 2.01.167 at commit `d92e6a57f0d16bd92626348731e408a78ba775f6`. Its SHA-256 is `28d60107b5d49af9a64759c28a2be3cb67132e22fd432744435746a0c02fa0bb`. The earlier 2.01.160 packaging instructions are retired.

## Checks

Run from the repository root. Use `python3 -m http.server 8000 --bind 127.0.0.1` in a checkout containing only public files. Open the root page. Verify the splash version, empty profile state and Import Backup. Use synthetic data for a round trip, restart and re-export. Check profile isolation, a missing or conflicting file, slot-specific skips, cycle end and inventory coverage. Preserve local data on failure.

The existing workflow in `.github/workflows/test.yml` uses Node 22 and Python. `npm test` checks the modules, `npm run test:split` checks extraction and `npm run privacy` scans the configured public paths. The privacy command does not cover the live index by default. Check the release HTML separately for embedded records, internal notes and prior database hydration. The browser smoke test uses Playwright 1.56.0 and a Chrome executable via CHROME_BIN. It checks the synthetic harness. Verify the standalone app separately.

## Release

For an authorized public release, keep private backups out of the checkout. Check the exact public candidate and the current main revision before updating. Preserve the previous verified public revision. Compare the committed file with the candidate and confirm the app loads on Pages. Record the result in the existing project controls. An uploaded file alone cannot demonstrate a working deployment.

If a rollback is required, restore only the verified public index from an approved revision in a new commit. Do not blindly revert to the previous commit, which may contain a notice or a private snapshot. Never overwrite device records or rewrite repository history during recovery.
