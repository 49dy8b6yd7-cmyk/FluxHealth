# FLUX Health architecture

## Runtime and ownership

GitHub Pages serves the complete `main/index.html`. The file contains HTML, CSS, a catalog, React and ReactDOM 18.2.0, the app and its persistence logic. There is no compilation step or server account needed to start it. A browser can open the standalone file. Use a consistent HTTP origin for persistence tests. No .env file or runtime secret is required. Do not add a package or change bundled versions without approval.

[Repository structure](../STRUCTURE.md) maps the separate module work. The shell, extracted styles and modular schedule helpers remain test infrastructure. The [parity plan](PARITY-PLAN.md) records prior checks. A shell cutover still requires explicit approval and verified parity. The live path is the standalone application.

## Data flow

1. The app reads the current browser's `flux_public:records` store. A new browser has catalog templates and empty history. Earlier public device data is offered by explicit choice when detected. Never hydrate private test storage on startup.
2. The user selects a JSON backup. `parseFluxHealthBackupText` parses it. `applyFluxHealthBackupImport` checks the FLUX Health envelope, user-data allowlist, collection shapes, duplicate identities and conflicts with stored events. The supported export uses schema 6, a data object, a key list and a profile scope. An individual import preserves the other person's rows. Shared vial identities must agree.
3. A successful restore commits the data together, checks readback and remounts the app without onboarding. A rejected restore reports an error. A temporary-storage warning means persistence is unavailable. Keep the source export and never clear existing records as a repair.
4. `collectHealthBackupData` builds a user-data export. Settings and history travel independently of UI code and version-specific repair routines. A device-local copy does not synchronize to another browser.

## Active, schedules and inventory

- A person owns their protocols and logs. Use the person and profile identity together. Preserve event IDs and local calendar dates. Never convert date-only input through UTC midnight to determine the user's day.
- `calendar166` handles interval anchors and effective-dated weekday changes. `slotStats166` and `pcxStats` distinguish taken, skipped, missed and upcoming occurrences. A skip applies to its scheduled slot. A finite cycle includes the last calendar day and ends there.
- `doseAmountFor` resolves configured amounts by date. A logged amount is historical evidence. A proposed future adjustment requires confirmation where configured. Check NEXT, Home, Active and Calendar against the same events before claiming parity.
- `fluxVialStockForProfile` uses available open and sealed rows once per vial ID. Keep shared totals distinct from a person's dose rate. `writeLogs166` accounts for unambiguous new unit draws. An import must never deduct historical use again.
- `fluxActiveStock166` separates current-dose equivalents from coverage of scheduled occurrences at confirmed amounts. Preserve unknown amounts and estimate labels. Only show a capacity percentage with a supported denominator. Premix volume uses its recorded units per mL.

## UI contract

Follow the embedded styles and existing components. Home uses the dark surface, cyan and gold accents, 20 px card radius, Inter body text and Space Grotesk headings. Use the source tokens `--fh-accent-2`, `--fh-warn` and `--fh-card-radius`. Preserve safe-area padding, slot labels, accessible button names, empty and error states and mobile touch targets. Check 375, 393 and 430 px widths for affected cards and controls. Show an increase only for a confirmed automatic change at the applicable occurrence. Keep the stage line in week and month/day format.

For checks, failure handling and rollback, see [DEPLOY.md](../DEPLOY.md).
