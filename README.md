# Flux Health

**Live Pages:** https://49dy8b6yd7-cmyk.github.io/FluxHealth/  
**Repo:** https://github.com/49dy8b6yd7-cmyk/FluxHealth

## Versions (2026-12-28)
- **Accepted private TEST:** 2.01.160 — Homepage development CLOSED
- **Canonical LOCK:** 2.01.116 FINAL-CLEAN (protected)
- **Public privacy-safe build:** 2.01.160 ready (SHA-256 `86b34aca6bb152c7885cdb13a7f03619ecc1ce9eebeeb93f60ccd14c3c59ec42`)
- **Pages runtime:** replace `main/index.html` per [DEPLOY.md](DEPLOY.md) (Contents API cannot push >1 MB)
- **Next assignment:** Peptides → Active (not started)

## Protocol numbering (portfolio 2026-12-28)
- **123** TEST & DELIVER
- **456** ACCEPT & PROMOTE (auto-runs 789)
- **789** CLOSE, SYNCHRONIZE & HANDOFF
- **LOCK** distinct freeze

Authority: Drive `Projects/00_MASTER_CONTROL/00_PROTOCOL_COMMAND_NUMBERING_ACTIVE_2026-12-28.md`

## Develop and test
- `npm test` / `npm run privacy` / browser checks as documented in CI
- Keep personal data and canonical backups out of this public repository

## Data and privacy
Repository and Pages are public. Use privacy-safe builds only. Synthetic fixtures under `fixtures/synthetic/`.

## Permanent release rule
Accepted promotion must update Drive and the actual public `main/index.html` when a public runtime change is authorized. Never publish personal records.
