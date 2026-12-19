# Flux Health

**Live Pages:** https://49dy8b6yd7-cmyk.github.io/FluxHealth/  
**Repo:** https://github.com/49dy8b6yd7-cmyk/FluxHealth

## Versions (verified 2026-12-18)
- Deployed monolith `index.html`: build 2.01.88
- Accepted private source (Drive): 2.01.91, not deployed here
- Version details: [docs/VERSION-DISCREPANCY.md](docs/VERSION-DISCREPANCY.md)

## Develop and test
- `npm test` runs the Node tests over the complete modules with synthetic fixtures
- `npm run privacy` scans public source for identifiers
- Browser: open `shell-test.html` or `thin-shell.html`

## Data and privacy
Personal profiles, inventory, schedules and backups stay in imported backups and settings files, never in source. Fixtures under `fixtures/synthetic/` are fictional.

## Restructure
See [STRUCTURE.md](STRUCTURE.md). The monolith stays runtime until a privacy-safe derived build passes browser parity.
