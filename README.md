# Flux Health

Personal peptide / health tracker app.

**Repo:** https://github.com/49dy8b6yd7-cmyk/FluxHealth  
**Pages (after enable):** https://49dy8b6yd7-cmyk.github.io/FluxHealth/  
**Drive source of truth (backups / handoff):** Flux → Health  
**App version (Drive emit):** 2.01.13

## Status — GitHub Pages restructure

| Phase | Status |
|-------|--------|
| 1. Scaffold folder layout | **Done** |
| 2a/2b. Extract protocols + fetch module | **Done** |
| 3. GitHub Pages prep | **This pass** — see [PHASE3.md](./PHASE3.md) |
| 4. Parity test vs Me / Juana / Merged | Not started |
| 5. Cut over / thin shell | Not started |

Live runtime is still the **monolith** `index.html`. Protocol catalog is also available as static JSON for the future split.

## Quick links

- App (monolith): `index.html`
- Catalog smoke test: [`catalog.html`](./catalog.html)
- Structure: [STRUCTURE.md](./STRUCTURE.md) · [PHASE2.md](./PHASE2.md) · [PHASE3.md](./PHASE3.md)

## Load order (backups — unchanged)

1. Open `index.html` (or Pages root)
2. Import **Me** → **Juana** → **Merged**
3. Hard-reload

## Non-negotiables

1. Index protocols primary for dose / cycle  
2. Rule **456** + one-current-layer on Drive  
3. Attribution = **this-pass-only**  
4. Reta default = Phase 2 photo chart  
5. Oxytocin off; Lipo-C + DSIP supply in current backups  

## Enable Pages

See [PHASE3.md](./PHASE3.md) — Settings → Pages → branch `restructure/phase-1-scaffold` → root.
