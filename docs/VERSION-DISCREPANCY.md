# Current version verification — 2026-12-19

- Accepted Drive version and public Pages runtime: **v2.01.98**.
- Runtime commit `0133c428a900e553b6aa24c7d1621020c76c2ab7`; index SHA-256 `196ad1f16815c31c6e9d9c3700689b04fe79ae8c5a08318d5391d3a26e00a721`.
- JavaScript syntax and isolated Home regression tests passed for the runtime; live Pages displayed v2.01.98 and Today/Tomorrow toggled correctly. Workflow-specific result and full imported-profile/device certification were not verified.
- Repository and Pages remain public. Full imported-profile and device parity are not independently recertified.
- Every LOCK/456 must update or verify the actual runtime, in addition to Drive, and verify the deployed version.

## Historical discrepancy (superseded)

# Version discrepancy record (updated 2026-12-18)

- Accepted baseline per live Drive: v2.01.91, 3,596,647 bytes, SHA-256 b89a123cab005d95b4dda6127c57bca4e3b577ff8e71416efb069a71e3c38b81 (Drive file metadata re-checked 2026-12-18 4:06 PM PST; no newer accepted version).
- GitHub main index.html: 4,101,104 bytes; build meta and FLUX_APP_VERSION independently verified as 2.01.88 per the Drive Handoff (supersedes the earlier unverified 2.01.89-era hypothesis).
- GitHub is behind Drive by 2.01.89, 2.01.90 and 2.01.91. It must not be labeled 2.01.91 until a privacy-safe derived build is released and verified.
- Drive is the sole restore authority.
