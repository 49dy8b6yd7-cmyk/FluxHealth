# Pages deploy — privacy-safe index.html

**Agent limitation:** GitHub Contents API max **1 MB**. No Git Data API (blob/tree/commit/ref) tools are exposed to the agent connector. Git HTTPS push from the agent session has no credentials. **Workstation or GitHub UI deploy is required.**

## Accepted public target (2026-12-28)
- **Version:** 2.01.160 (Homepage closed; Peptides → Active next)
- **Privacy-safe artifact:** `index-PUBLIC-2.01.160.html`
- **SHA-256:** `86b34aca6bb152c7885cdb13a7f03619ecc1ce9eebeeb93f60ccd14c3c59ec42`
- **Drive file:** https://drive.google.com/file/d/16ouq9zCo2su6_R0Jc75wxrNDHygeSILw/view
- **Contains:** application code only; empty snapshot; no personal logs/profiles
- **Canonical LOCK (unchanged):** 2.01.116 FINAL-CLEAN

## Deploy (authorized workstation)

```bash
set -euo pipefail
REPO_DIR="${REPO_DIR:-$HOME/FluxHealth}"
PUBLIC_SRC="${PUBLIC_SRC:-./index-PUBLIC-2.01.160.html}"
EXPECTED_SHA="86b34aca6bb152c7885cdb13a7f03619ecc1ce9eebeeb93f60ccd14c3c59ec42"

if [ ! -d "$REPO_DIR/.git" ]; then
  git clone git@github.com:49dy8b6yd7-cmyk/FluxHealth.git "$REPO_DIR"
fi
cd "$REPO_DIR"
git fetch origin && git checkout main && git pull --ff-only origin main
git tag -f rollback-pre-2.01.160-public HEAD

test "$(shasum -a 256 "$PUBLIC_SRC" | awk '{print $1}')" = "$EXPECTED_SHA"
cp "$PUBLIC_SRC" index.html
git add index.html
git commit -m "Deploy privacy-safe FLUX Health 2.01.160 (Homepage closed; no personal data)"
git push origin main

curl -sL "https://raw.githubusercontent.com/49dy8b6yd7-cmyk/FluxHealth/main/index.html" | shasum -a 256
curl -sL "https://49dy8b6yd7-cmyk.github.io/FluxHealth/" | head -c 500
```

Or: GitHub UI → Upload files → replace `index.html` on `main` → hard-refresh Pages.

## Rollback
```bash
git checkout rollback-pre-2.01.160-public -- index.html
git commit -m "Rollback public index before 2.01.160"
git push origin main
```
