# Blank screen on Pages — root cause + fix

**Attribution (this pass only):** Grok - hart.oracle-06@icloud.com  
**Date:** 2026-12-09

## Symptom
Dark grid background, no UI. Console:
```
SyntaxError: Unexpected identifier 'vX'
SyntaxError: Unexpected identifier 'v2'
```

## Cause
A bulk version-bump replace corrupted JavaScript. Example broken form:
```js
window.FLUX_APP_VERSION_LABEL v2.01.13"v"+(window.FLUX_APP_VERSION||"1.20.0")
```
Must be:
```js
window.FLUX_APP_VERSION_LABEL || ("v"+(window.FLUX_APP_VERSION||"1.20.0"))
```

## Fix status
- Fixed in local / Drive `index.html` (v2.01.13)
- GitHub `main` still has the broken monolith until `index.html` is replaced (4MB — upload from Drive or desktop)

## How to publish the fix (phone or desktop)
1. Download fixed `index.html` from Flux/Health on Google Drive (latest upload)
2. GitHub → FluxHealth → `index.html` → pencil/upload → replace file → Commit to **main**
3. Wait ~1 min for Pages · hard-refresh

Or from a computer with git:
```bash
# replace index.html with the fixed Drive copy, then:
git add index.html && git commit -m "fix: restore FLUX_APP_VERSION_LABEL JS syntax" && git push origin main
```

## Prevention
Never bulk-replace version strings across the whole monolith. Only touch the constant assignments:
- `window.FLUX_APP_VERSION = "..."`
- `window.FLUX_APP_VERSION_LABEL = "v..."`
- `window.FLUX_APP_BUILD = "..."`
