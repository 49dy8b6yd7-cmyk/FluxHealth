# Flux Health

**Live Pages:** https://49dy8b6yd7-cmyk.github.io/FluxHealth/  
**Repo:** https://github.com/49dy8b6yd7-cmyk/FluxHealth

## Versions (verified 2026-12-18)
- Deployed monolith `index.html`: build 2.01.88
- Accepted private source (Drive): 2.01.91, not deployed here
- Version details: [docs/VERSION-DISCREPANCY.md](docs/VERSION-DISCREPANCY.md)

## Develop and test
- `npm test` runs the Node tests over the complete modules with synthetic fixtures
- `npm run privacy` scans modules, fixtures, tests, tools, docs, workflow and harness files for identifiers. Legacy index.html and repository history remain outside this scan
- Run npm run test:split with Python 3 and npm run test:browser with Python Playwright and CHROME_BIN set to Chrome. CI runs both on every push and pull request.
- Browser: open `shell-test.html` or `thin-shell.html`

## Data and privacy
Keep personal data and private builds outside this checkout. The legacy runtime still contains embedded profile logic. Use synthetic data for testing. Fixtures under `fixtures/synthetic/` are fictional.

## Restructure
See [STRUCTURE.md](STRUCTURE.md). The monolith stays runtime until a privacy-safe derived build passes browser parity.
