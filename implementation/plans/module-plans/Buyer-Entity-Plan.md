# Buyer Entity Page — Module Plan

Reusable decisions and standing checks for this module. Read before any session on it (RULES.md §5).

- Module folder: `source/web/chrome/specs/Buyer Entity Page/` (one script per scenario ID, shared helpers in `_support/entity.ts` and `_support/wizard.ts`, defects in `Know Issues/`, scripts that cannot run in `Not Executed/`).
- Run: `npm run test -- --product=chrome --module="Buyer Entity Page" --no-ask=true` with `WORKERS=4` (one login is shared through a lock file). About 25 minutes when UAT is fast.
- Account: **Buyer** (`BUYER_EMAIL`, `BUYER_PASSWORD`; MILTON BUYERS DUBAI, one entity). Criticality **Critical**.
- Reference (not the scenario list): tab "Buyer Entity Page" of the manual suite (254 cases). All are traced in `Buyer-Entity-TestCases.md`.
- Built from the Supplier Entity module with the generator `genbe`; **from 2026-10-22 the spec files are maintained by hand: do not regenerate** (it would undo the fixes made after the first run).

## Counts (2026-10-22)
303 scripts: 138 Positive, 133 Negative, 32 Edge. 18 are NOT EXECUTED, 285 run: **242 pass, 43 known defects (KI-BE-001..012)**.

## Standing decisions
- **Nothing is saved.** The wizard save calls and the Add Entity submit are answered locally (`expectNoWrites`); the entity list is only changed locally for the empty / long / broken-document scripts.
- Duplicate-value and cross-field cases (7 + 5), and cases that need a second entity or a real server save, are **not executed** (`Not Executed/`): a real save creates an entity that cannot be deleted from UAT. The multi-card scripts (BE-ENT-MULTI-01, BE-ENT-TOGGLE-02) wait for a second entity.
- UAT limits: login rate limit (about 8 in a few minutes, then ~10 minutes locked), one active session per user, token ~15 minutes, malware-scan rate limit (the upload helper waits it out).
- The file name of an upload is read only from links whose text ends in an extension (the step's "Previous" link is not a file) and, for the logo, from the read-only box.

## Differences from the Supplier module
- Menus and routes are `/freightForwarders/...`; no entity picker after login.
- Card: `KYC Verified` only, `Connected Suppliers`, four masked values, two documents, no Bank Account Information.
- Tile label `Pending KYC` (the key is still `pendingPsp` in the helper).
- Wizard: nine steps, no Bank step, Payment file (CSV) step, Business Info has no VAT / website / volume / outlet / employee fields; the stepper lists "Payment file" twice in places.

## Known defects (expected to fail)
KI-BE-001..012 in `Know Issues/README.md`: corrupt files accepted, missing inline messages, script text kept, invalid ID/DOB/e-mail accepted, shares over 100%, accents altered, Payment file required rule, flat completion percentage, pop-up whitespace/short names, Add Entity does not list the new entity, tile and card data, lost network message.

## Open questions for the BA
OQ-BE-1..4 in `Know Issues/README.md`.
