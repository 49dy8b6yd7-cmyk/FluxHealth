# Pages deploy — privacy-safe index.html

**INVALIDATED:** `index-PUBLIC-2.01.160.html` (SHA `86b34aca…`) — auto-hydrated personal data from IndexedDB `FLUXHealth_test_201153_backup`.

**REQUIRED artifact:** `index-PUBLIC-2.01.160-PRIVACY-CLEAN.html`  
**SHA-256:** `92e20c1dc6a3d39239476255e8deb6d336e3d5fa60c0bf165f53000de33dc703`  
**Drive:** search `index-PUBLIC-2.01.160-PRIVACY-CLEAN.html` in 01_FLUX_HEALTH

## Privacy boundary (permanent)
- Empty embedded snapshot only
- Version-specific LS prefix (`flux_public_*`) and IDB name (`FLUXHealth_public_*_empty`)
- No copy of `fluxh_*` from prior IDB databases into a fresh distribution session
- No automatic backup restoration on open
- Fresh install: empty personal dataset (catalog templates only; no active doses/logs)
- Existing install: preserve legitimate user LS/IDB under the same distribution prefix; never silently replace from embedded private backups
- Private TEST builds and data-only JSON backups remain separate

References: portfolio preservation/privacy rules in Cross-Agent protocol; FLUX data-only backup boundary.

## Deploy (workstation — after owner verifies PRIVACY-CLEAN)
```bash
set -euo pipefail
EXPECTED_SHA="92e20c1dc6a3d39239476255e8deb6d336e3d5fa60c0bf165f53000de33dc703"
PUBLIC_SRC="./index-PUBLIC-2.01.160-PRIVACY-CLEAN.html"
test "$(shasum -a 256 "$PUBLIC_SRC" | awk '{print $1}')" = "$EXPECTED_SHA"
# clone FluxHealth, tag rollback-pre-2.01.160-public, cp to index.html, commit, push main
```

Do not deploy until isolated fresh-browser verification passes (0 personal logs/doses).
