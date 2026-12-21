# Current version verification — 2026-12-20

- Accepted Drive version and public Pages runtime: **v2.01.116**.
- Runtime commit `6f927ae086759beb058f07e7f3b1473f1a9e871b`; index SHA-256 `994ddafed3694364b6f8e17ce6384db09b33bdcf82db3209d4f108b4de6876b4`.
- Verified syntax and isolated schedule cards, navigation handlers, progress, date-based highlights and backup export. Public builds rely on supplied profile data and exclude private fallback schedules. Device verification remains separate.
- Repository and Pages remain public. Full imported-profile and device parity are not independently recertified.
- Every LOCK/456 must update or verify the actual runtime, in addition to Drive, and verify the deployed version.

## Historical discrepancy (superseded)

# Version discrepancy record (updated 2026-12-18)

- Accepted baseline per live Drive: v2.01.91, 3,596,647 bytes, SHA-256 b89a123cab005d95b4dda6127c57bca4e3b577ff8e71416efb069a71e3c38b81 (Drive file metadata re-checked 2026-12-18 4:06 PM PST; no newer accepted version).
- GitHub main index.html: 4,101,104 bytes; build meta and FLUX_APP_VERSION independently verified as 2.01.88 per the Drive Handoff (supersedes the earlier unverified 2.01.89-era hypothesis).
- GitHub is behind Drive by 2.01.89, 2.01.90 and 2.01.91. It must not be labeled 2.01.91 until a privacy-safe derived build is released and verified.
- Drive is the sole restore authority.
