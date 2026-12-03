# Supplier Entity — Module Plan

Reusable decisions and standing checks for this module. Read before any session on it (RULES.md §5).

- Module folder: `source/web/chrome/specs/Supplier Entity/` (one script per scenario ID, shared helper in `_support/entity.ts`, defects written up in `Know Issues/`)
- Run: `npm run test -- --product=chrome --module="Supplier Entity"` (the CLI quotes the name; the folder name has spaces on purpose, same as the Help module)
- Criticality: **Critical** (the entity record holds bank accounts, KYC/PSP status and stakeholders that payments depend on). Scope: the Entity page (summary tiles, entity cards), the Add New Entity pop-up, and what the submit does (opens the onboarding wizard).
- Reference only (not the scenario list): tab "Supplier Entity" of the manual suite (288 cases). The buyer tab "Buyer Entity Page" is not covered here.
- Scenario IDs: `SE-<AREA>-<WHAT-IS-CHECKED>` (areas ENT = Entity list and the manual "DEFECT" section, ADDENT = Add New Entity pop-up). **Original 33 manual cases: 18 Positive, 8 Negative, 7 Edge.** One script per manual case (all 33 in-scope cases mapped, see the traceability table in `testcases/Supplier-Entity-TestCases.md`). 5 are `@known-defect`; 4 are blocked placeholders (`test.fixme`).
- Locators: `locator-maps/Supplier-Entity-Elements.md`. Test cases: `testcases/Supplier-Entity-TestCases.md`, `...-UserScenarios.md`.

## Scope decision (owner, 2026-10-13)

The manual tab has 288 cases: 33 are the Entity list, the Add New Entity pop-up and the "DEFECT - Add Entity navigation" group; the other **255 are the onboarding wizard** for a new entity (Business Info 82, Commercial License 9, Articles 6, Stakeholders 36, Signatories 29, Bank 38, Admin 18, Invoice Templates 11, T&C 4, Compliance 3, Review 5, Stepper 6, Draft 8). Those repeat the "Supplier Onboarding" tab and are NOT scripted here; they are planned under business-onboarding (module 2). The test-case document lists them by section so nothing is lost.
Suite state at that point: scripts already existed and had been run twice (2026-10-13); this pass wrote the missing documents (test cases, user scenarios, locator map, this Plan, catalog and coverage rows, Know Issues) and changed no script.

## Standing decisions

1. **UAT only.** Account from `.env`: `SUPPLIER_EMAIL`, `SUPPLIER_PASSWORD`; OTP is the UAT default `DEFAULT_OTP=000000`. Entity: "PRODUBAI AIRLINES - Dubai" (override with `ENTITY_LOGIN`). The account has three entities (the signed-in one first on the page).
2. **Nothing is created in UAT, ever.** The Add New Entity submit only stores the form in `sessionStorage` (`newEntityDraft`) and opens the wizard; nothing reaches the server until a wizard step is saved (**Save and Proceed**). Entities and drafts cannot be deleted, so no script may click Save and Proceed or call the onboarding save. `openWizard()` sets the draft and opens `/airlines/onBoarding` directly. SE-ADDENT-CANCEL-01 and SE-ADDENT-DUP-01 assert that no write request is sent.
3. **One login per run, reused** (same helper design as the Help module): cached in `executions/<runId>/auth-supplier-entity.json`, refreshed after 8 minutes, waits out a login lockout (HTTP 429, about 10 minutes after roughly 8 logins). **One active session per user:** do not run this module at the same time as another module on the same account.
4. **Tests are order-independent and read-only**, so they can be re-run any number of times. The card scripts depend on the test data of the three entities (first: approved, Customer ID empty, 3 bank accounts, 6 buyers, stakeholder HELVIN PETER SON 38%; second: BPSP, FCP-UAE-38; third: KYC pending, FCP-ARE-000843, AJMAN BANK, buyer JOSH BUYERS). If that data is changed in UAT, SE-ENT-MULTI-01, SE-ENT-CARD-05/06/07 and SE-ENT-CARD-03 are the scripts to update.
5. **Known defects are tagged `@known-defect`** and expected to fail until fixed (reported separately by the triage report). When one is fixed, remove the tag and the "(known defect)" note in the catalog.
6. **Blocked placeholders (`test.fixme`)**: SE-ENT-EMPTY-01 and SE-ENT-STATS-02 (need an account with 0 entities). (SE-ADDENT-EMAIL-01/02 were deleted 2026-10-15: no e-mail field in the UAT pop-up.)

## Live behaviour that differs from the manual suite (confirmed 2026-10-13)

| Manual suite says | Live UAT does | Scenario |
|---|---|---|
| Pop-up fields: Business Name, Business Email Address, Business Address, City, Currency | Business Name, Address, City, Currency and a Buyer / Supplier toggle; **no e-mail field** | SE-ADDENT-OPEN-01 (the e-mail cases were deleted) |
| "Business Address is required" / "City is required" / "Business Name is required" | "Address is required." / "City is required." (with full stop) / "Business Name is required" (no full stop) | SE-ADDENT-ADDR-02, -CITY-02, -NAME-02 |
| "Currency is required" when unselected | Currency is preselected (AED) and cannot be empty | SE-ADDENT-CUR-02 |
| Cancel or x closes the pop-up | Only an x (and Esc); no Cancel button | SE-ADDENT-CANCEL-01 |
| "PSP Verified by / KYC Verified by" with names | Verification Status shows YES/NO; verifier names, e-mails and assigned dates are in Contact Information | SE-ENT-CARD-04 |
| Connected Buyers count equals the chips | The header count can be larger: at most three chips, then SEE ALL (opens Buyers) | SE-ENT-CARD-06 |
| Stakeholder shares "consistent with the 100% total" | The card lists one stakeholder (38%); the script checks each share and a total of at most 100% | SE-ENT-CARD-05 |
| Duplicate Business Name: warn or allow ("confirm with BA/Dev") | Accepted at this step with no warning observed; the script accepts either and records what it saw | SE-ADDENT-DUP-01 |
| Submit adds the entity (defect case) | Opens the full onboarding wizard (confirmed defect) | SE-ENT-DEFECT-01 |
| Wizard labels overlap (defect case) | Does not reproduce at 1440x900 | SE-ENT-DEFECT-05 |

## Known defects (expected to fail)

Full write-ups with steps and screenshots: `specs/Supplier Entity/Know Issues/` (README.md is the index).

- KI-SE-001 SE-ENT-STATS-01-SUMMARY-TILES-MATCH-CARDS: Pending PSP shows 2, one entity is not PSP verified (rule unconfirmed).
- KI-SE-002 SE-ENT-CARD-02-BADGE-MATCHES-ACTUAL-STATUS: the not-approved entity has no status badge.
- KI-SE-003 SE-ENT-CARD-03-BASIC-INFO-FIELDS-COMPLETE: Customer ID of the approved entity is empty (may be a data gap).
- KI-SE-004 SE-ENT-CARD-09-BROKEN-DOCUMENT-SHOWS-GRACEFUL-ERROR: a failing document request shows no message.
- KI-SE-005 SE-ENT-DEFECT-01-SUBMIT-ADDS-ENTITY-ON-LIST: Add New Entity opens the full onboarding wizard.

## Standing result (run 2026-10-13T11-54-52-650Z, the latest; the run before it, 11-46-06Z, also ended with failures)

33 scenarios: **24 pass, 5 fail (all known defects KI-SE-001..005), 4 blocked.** No AI invocations in the run. All 24 passing scenarios were run in that one run.

## Decisions

- **Owner, 2026-10-13:** scope is the 33 in-scope manual cases and their documents; the wizard cases (255) are not scripted here. Do NOT raise the defects with the dev team yet (captured in `Know Issues/`, raised once all modules are finished). Do NOT commit until four other modules are also complete.

## Open items

Owner questions OQ-1..OQ-5 are listed in `Know Issues/README.md` (e-mail field in the pop-up, intended behaviour after the submit, duplicate-name rule, what Pending PSP counts, an account with no entities).
Not attempted: unmasking values with the eye icon, the Buyer Entity page, the BPSP-entity specific fields, a second supplier user, a real entity creation (cannot be undone), and the 255 wizard cases.

## De-duplication

Each check lives in one scenario. The redirect to the wizard is owned by SE-ENT-DEFECT-01 (the others only wait for it or open the wizard by address); card content checks are split by section (CARD-01 sections, CARD-03 basic info, CARD-04 verification, CARD-05 stakeholders, CARD-06 buyers, CARD-07 bank, CARD-08 documents, MULTI-01 data not shared between cards). Before adding an assertion, grep the other scripts for it.

## Update 2026-10-14 — whole module (three pages)

- **Scope decision changed:** the onboarding wizard (the new Add Entity page, all 255 manual cases) IS scripted here (`SE-WIZ-*`); the old "defer to business-onboarding" decision no longer applies. Reuse these scripts when business-onboarding is built.
- **State (2026-10-22): 429 scripts** = 38 Entity page (SE-ENT), 43 Add New Entity pop-up (SE-ADDENT), 348 wizard (SE-WIZ). **410 run: 342 pass, 68 known defects (KI-SE-001..031)**; 19 are blocked placeholders (`test.fixme`: duplicate checks and drafts need a real save; e-mail field and empty account missing). The 52 untagged failures of the owner's run of 2026-10-21 were resolved on 2026-10-22: upload name read ("Previous" link counted as a file), "Update Stakeholder" / "Update Account" buttons, the Admin mobile message is a pop-up, the Bank Name list cannot be typed into, amount scripts judged by the field leaving the page, and 25 real defects tagged (KI-SE-026..031).
- **Gap review (2026-10-14):** the three pages were probed live and compared with the scripts. 95 scenarios were added: spaces-only on 16 mandatory boxes, accented / apostrophe / hyphen names, decimal point in number boxes, number and length boundaries (mobile 8/9 digits, Emirates ID 15 digits, ZIP 10, volumes 20 digits), website and e-mail variants, old date of birth, ID type switch, IBAN clean-up, invoice templates mandatory, replace and clear on all 8 file boxes, five save-failure cases (500, 400 with a reason, lost connection, 401, double-click), mocked data on the Entity page (script in name, 12 entities, 200-character name, empty sections, 401), pop-up UI / keyboard / modal checks and a labels-markers-limits check per wizard step. Standing: **69 pass, 26 fail (all known defects KI-SE-016..025)**, run 2026-10-14T13-18-01Z plus targeted re-runs.
- **How failures are simulated:** server answers are changed locally (`page.route`: the wizard helper answers the save and the scan; `mutateBusinesses()` changes the entity list). Nothing is written to UAT. Helpers added: `mutateBusinesses` (entity.ts), `SLOTS`, `slotName`, `slotClear`, `dismissMessageBox`, `messageBoxText` (wizard.ts).
- **Live facts worth remembering:** a blocked step can open a message box ("Incomplete ... Please correct the errors") that must be closed (`dismissMessageBox`) before the next Save and Proceed; the file format is checked in the browser, size and malware by the scan; Enter does not submit the pop-up; the new file scripts answer the scan locally (only the original U01..U06 file scripts use the real scan).
- **Not covered / still blocked:** duplicate Commercial License / TRN / VAT / ZIP / ID numbers and drafts (need a real save, which would create an undeletable entity), the exact 1 MB file boundary (the wizard says "Max size: 1 MB" without saying whether 1 MB itself is allowed), the Buyer Entity page, Submit Onboarding (never clicked).
- **Process:** nothing committed, no defect raised (owner decisions 2026-10-13). 16 scenarios of run 2026-10-14T07-01 also failed; they are not part of this pass and still need a look.

## Clean-up 2026-10-15 (owner request: delete weak, duplicate and invalid test cases)

26 scripts and their test-case, catalog and coverage entries were deleted (copies kept outside the repo): **4 duplicates** (COUNTRY-01, VOLCUR-01, ADDENT CUR-03, EYE-01), **9 weak** (five CONSISTENCY-HANDLED, two UNDERAGE-HANDLED, CHIP-01, IBAN-CHECKSUM01) and **13 invalid** (manual cases for things the live app does not have: pop-up e-mail field, licence expiry date, option lists for free-text boxes, admin pre-fill). The list is at the end of `testcases/Supplier-Entity-TestCases.md`. Left in place on purpose: the partial overlaps (SUBMIT-01 vs the four empty-field scripts, COMP-02 vs COMP-07..09, currency valid vs options on one-option lists, STATS-01 vs SELECT-01) and the 19 blocked cases that need a real save (drafts, duplicate numbers, CSV injection, final submit). Now: 429 scripts, 137 Positive, 230 Negative, 62 Edge (410 runnable, 19 blocked).

## Not Executed folder (2026-10-15)

The 19 blocked placeholders (`test.fixme`) were moved to `specs/Supplier Entity/Not Executed/` (README.md there lists each one and the reason) so the owner can review them later. Scripts there import the helpers from `../_support/`. A normal run of the module still lists them as skipped (not executed). Document paths were updated.
