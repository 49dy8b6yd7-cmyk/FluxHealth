# Privacy-safe derived test build plan

Owner decision 2026-12-18: repository stays public for testing; no visibility or Pages configuration change.

Finding: the accepted private app and the current public source contain identifiable profile-specific health-history and personal attribution fields.

Plan
1. Derive from exact accepted Drive v2.01.91 bytes (SHA-256 recorded above).
2. Replace identifiable profile data and attribution fields with synthetic, non-identifiable profiles; change nothing else (calculations, UI, behavior).
3. Record source hash, derived hash, commit and version label (derived from 2.01.91; no artificial version bump).
4. Verify parity in a real browser using synthetic data: version, Home chips/NEXT, profile switching, import/export, routes, storage separation.
5. Only then wire modules, extract CSS and perform the thin-shell cutover.
6. No canonical backups (Me/Juana/Merged) in the repository.

Status: steps 1-6 blocked, see PHASE12.md.
