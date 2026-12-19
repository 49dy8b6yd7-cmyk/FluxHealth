# Deployment checks

December 18, 2026

The private 2.01.91 source was reconstructed byte for byte. A local integration used 14 external stylesheets, 10 extracted scripts, the core registry and the schedule hook. Chromium 131 at 390 × 844 used locally cached React 18.2.0 and synthetic returning-user profiles. Home, Peptides, Workouts and Fasting produced matching screen text. Switching profiles isolated their fixture items. The active profile persisted after reload. The selected backup excluded the other synthetic profile and retained shared library entries. A full synthetic round trip restored both people.

Release requirements

- Remove embedded private profile, history and attribution content from the release output. Treat the split ZIP as private. Scan all release files separately from the module CI check.
- Repeat the browser comparison on the sanitized output. Check first-run onboarding, navigation back from Fasting, NEXT ordering, chip layout, file import/export and IndexedDB recovery. Cached dependencies do not certify offline startup.
- Replace the legacy entry point only after those checks pass. Verify Pages returns the expected build and assets. Keep rollback available.

## Private regression test

Run tools/private-parity.py only with the verified private source and trusted React libraries outside the checkout. The test serves files in memory through Playwright request interception. It compares nine returning-user screens, synthetic backup functions and profile selection after reload. The integrated test variant runs js/core/restore-selection.js before React mounts. The standalone application is unchanged.

The original boot sequence can select the first profile before IndexedDB restores a missing active selection. The test variant validates the saved owner before mounting. It also checks the synthetic selection after deleting only the localStorage selection key. The public harness tests missing, duplicate and unmatched selections. First-run Skip and Skip Setup and the Fasting style dismissal were also exercised separately in Chromium.

## Saved schedule guard

Honor explicit saved weekdays, including legacy mode labels, before falling back to the weekday of the start date. Never use the compound name to infer a household schedule. Synthetic tests cover weekday selection, owner separation and non-mutation.

The standalone source can supply private fallback values when the imported record has no amount. A public build cannot embed those values. Treat missing-field comparisons as a separate release gate. Do not mark release parity complete based on populated synthetic fixtures alone.
