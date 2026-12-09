# Flux Health

Personal peptide / health tracker app.

**Repo:** https://github.com/49dy8b6yd7-cmyk/FluxHealth  
**Drive source of truth (backups / handoff):** Flux → Health  
**Current app version (Drive emit):** 2.01.13

## Status — GitHub Pages restructure

| Phase | Status |
|-------|--------|
| 1. Scaffold folder layout | **In progress** (`restructure/phase-1-scaffold`) |
| 2. Extract CSS / data / modules from monolith | Not started |
| 3. Wire GitHub Pages | Not started |
| 4. Parity test vs Me / Juana / Merged backups | Not started |
| 5. Cut over | Not started |

Today the live app is still the **monolith** `index.html` (~4 MB). Scaffold folders under `css/`, `js/`, `mockup/` are placeholders for the split.

## Load order (unchanged)

1. Open `index.html`
2. Import **Me** backup
3. Import **Juana** backup
4. Import **Merged** backup
5. Hard-reload

Backup load = **data only**. Layout and UI logic live in the app.

## Non-negotiables

1. Index protocols are primary for dose / cycle / recon
2. Rule **456** + one-current-layer hygiene on Drive for shipping emits
3. Attribution is **this-pass-only** (agent who ran the pass)
4. Reta default protocol = Phase 2 photo chart (Me after Tue 8 mg; Juana 5→6×2→photo @ 8)
5. Oxytocin remains off; Lipo-C + DSIP supply vials present in current backups

## Structure (target)

See [STRUCTURE.md](./STRUCTURE.md).

```
flux-health/
├── index.html              # thin shell (today: full monolith until extract)
├── css/app.css
├── js/
│   ├── boot.js
│   ├── peptides/
│   ├── ui/
│   └── data/
├── mockup/
├── STRUCTURE.md
└── README.md
```

Backups stay on Google Drive (not deployed to Pages).
