# Pages deploy — index.html 2.01.25

**Why agent cannot push index via API:** GitHub Contents API max file size is **1 MB**. Current `index.html` is ~3.9 MB.

## Deploy (1 minute)

1. Open [Drive Health `index.html`](https://drive.google.com/drive/folders/1XU_egEhXXly2ttWFuD68mv6XvaHpgLTs) — download **2.01.25** (self-contained; CSS inlined).
2. GitHub → [FluxHealth](https://github.com/49dy8b6yd7-cmyk/FluxHealth) → **Add file → Upload files**.
3. Drop `index.html` → commit to **main**.
4. Hard-refresh https://49dy8b6yd7-cmyk.github.io/FluxHealth/

## What’s in 2.01.25
- Semax taken-today homepage fix
- Schedule module prefer + inline fallback
- CSS extracts inlined (works even if `css/*.css` missing on Pages)
- Progressive `js/peptides/*` scripts when present

**Attribution (this pass only):** Grok - dominiquemenchaca1@gmail.com
