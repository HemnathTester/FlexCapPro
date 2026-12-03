# Add Supplier — Module Plan

Reusable decisions and standing checks for this module. Read before any session on it (RULES.md §5).

- Module folder: `source/web/chrome/specs/Add Supplier/` (one script per scenario ID, shared helper in `_support/supplier.ts`, defects written up in `Know Issues/`, scripts that must not run in `Not Executed/`)
- Run: `npm run test -- --product=chrome --module="Add Supplier"` (the folder name has spaces on purpose). The whole module takes about 4 minutes with `WORKERS=4` and the default login window.
- Account: **Buyer** (`BUYER_EMAIL`, `BUYER_PASSWORD`; MILTON BUYERS DUBAI). The owner also gave a Supplier-portal account (Routeflight@yopmail.com, in `.env` as `ADDSUP_EMAIL`/`ADDSUP_PASSWORD`); it has no Suppliers page (its menu has Buyers / Add Buyer, which is the manual tab "Supplier Buyer page") and is NOT used by this module. The owner confirmed the Buyer login on 2026-10-21.
- Criticality: **Standard**. Scope: the Buyer's Suppliers page (`/freightForwarders/clients`), the Add New Supplier pop-up, the supplier detail page (`/clientDetail`: Profile and Invoices tabs), the Edit Supplier form and the Delete Supplier question.
- Reference (not the scenario list): tab "Add Supplier Page" of the manual suite (42 cases: 22 FUNC, 20 VAL). All 42 are mapped.
- Scenario IDs: `AS-<AREA>-<NN>-<WHAT>`. Areas: TILE, SEARCH, CRIT, GRID, DET, EDIT, ADD, VAL, DEL, API, E2E, GUARD, RESP, HDR.
- Locators: `locator-maps/Add-Supplier-Elements.md`. Test cases: `testcases/Add-Supplier-TestCases.md`, `...-UserScenarios.md`.

## Counts (2026-10-21)
97 scripts: 50 Positive, 40 Negative, 7 Edge. 42 are the manual cases, 55 are extras (live-UI review and a page-level gap review the same day).
**95 run, 2 are NOT EXECUTED** (`Not Executed/`: AS-VAL-12 duplicate Unique ID and AS-VAL-13 special characters in the Business Name; each would create a permanent supplier on every run).
Latest result of the 95 that run: **79 pass, 16 fail; all 16 failures are `@known-defect` scripts** (KI-AS-001..019).

## Standing decisions
- **Created suppliers can never be deleted** (DELETE answers "Mapping not found"). The owner chose on 2026-10-21 to really create QA suppliers; to keep the damage small only AS-ADD-02 creates one (one `QA-AUTO-SUP-<id>` per run, with unique Licence and TRN because the server treats a repeated Licence/TRN as an existing supplier). Everything else uses the shared QA supplier `QA-AUTO-SUP-a-mvhpn835` (Unique ID QAMVHPN835A) or answers `supplierCreationByBuyer` locally (`guardCreate`). The existing suppliers (PRODUBAI AIRLINES with 1,201 invoices, MILTON BUYERS) are never changed.
- QA suppliers now in UAT (cannot be removed): QA-AUTO-SUP-a-mvhpn835 (shared), @@@###mvhprwc7 and QA-AUTO-SUP-dup-mvhpzysi (found by hand, KI-AS-012/013), QA-AUTO-SUP-mvhq8r0i41 (first run of AS-ADD-02), plus one more per later full run. Ask the dev team to clean them when defects are raised.
- If the shared QA supplier is ever removed, run AS-ADD-02 once and update `SHARED`/`SHARED_UID` in `_support/supplier.ts`.
- UAT limits: login is rate-limited (about 8 logins in a few minutes, then up to ~10 minutes locked; hit once on 2026-10-21 after many probe logins), one active session per user, token ~15 minutes. One login per run, cached 8 minutes, a lock file shares it between workers.
- The server messages of the create request appear in a pop-up over the form (not inside it), so scripts look for them in the whole page and press OK.

## Live behaviour that differs from the manual suite
- Clicking a supplier name does nothing: the arrow opens the row, View Details opens the detail (OQ-AS-2).
- The country is checked by the server, not the browser; Business Name (80), Licence (30) and TRN (30) stop at their limit in the box.
- The Edit Supplier form opens empty, saves nothing (403) and has a disabled Relationship Manager step; the grid's Edit icon opens the Add pop-up.
- The Add pop-up closes with its X only (Escape and clicking outside do nothing).
- The buyer's own business appears as a supplier row.

## Known defects (expected to fail)
KI-AS-001..019 in `Know Issues/README.md`. Highest severity: Edit unusable (001, 002, 003), delete fails (007), silent failures of the list and invoices (017, 018).

## Open items
OQ-AS-1..7 in `Know Issues/README.md`. Not checked: the e-mail the new supplier may receive (yopmail human check), the Supplier-portal "Add Buyer" mirror page (separate manual tab, 114 cases), real creation of the two not-executed cases.

## Update 2026-10-21
Built from the manual tab, then a page-level gap review added 24 scripts. Script fixes: server messages are read from the whole page, a no-invoice supplier has no grid heading, the Add Supplier menu link only exists after Suppliers is open, and a message check that matched "Mobile Number" by accident was tightened. Nothing committed, no defect raised.
