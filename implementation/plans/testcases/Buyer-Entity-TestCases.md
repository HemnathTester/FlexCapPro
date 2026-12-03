# Buyer Entity Page — Test Cases

Module: **buyer-entity** (Entity page: entity card and summary tiles, the Add New Entity pop-up, and the onboarding wizard that opens after it)
Criticality: **Critical** (identity and KYC data of the buying business). Edge and negative coverage is deliberately heavy.
Source of truth used: `knowledge/doc/Flexcap_Pro_Regression_Usermodule_Testcases 1.xlsx` tab "Buyer Entity Page" (254 manual cases, all traced in the table at the end), live UAT screens captured 2026-10-21/22 (locator map: `locator-maps/Buyer-Entity-Elements.md`).
**Structure: one script per case**, in `source/web/chrome/specs/Buyer Entity Page/`. The module was built from the Supplier Entity module (same screens) and adapted to the live Buyer screens: Buyer login, "Connected Suppliers", "KYC Verified" only, four masked values, no Bank Account step, a Payment file step (CSV), and no supplier-only Business Info fields.

Current state of the module (2026-10-22): **303 scripts**: 37 Entity page, 43 Add New Entity pop-up, 223 onboarding wizard; 285 run, **18 are NOT EXECUTED** (`Not Executed/`). Latest result of the 285 that run: **242 pass, 43 fail and every one of those is an `@known-defect` script** (KI-BE-001..012).
Run: `npm run test -- --product=chrome --module="Buyer Entity Page"` (add `--scenario=<ID>` for one scenario). Account: Buyer from `.env` (OTP 000000). One login is reused for the whole run. **No scenario creates anything in UAT:** the wizard saves are answered locally.

Regression set: BE-ENT-STATS-01, BE-ENT-CARD-01, BE-ENT-CARD-04, BE-ENT-CARD-08, BE-ADDENT-OPEN-01, BE-ENT-DEFECT-02, BE-WIZ-STEP-07, BE-WIZ-REVIEW-01.

## Summary by area
| Area | Scripts | Pass | Known defect | Not executed |
|---|---|---|---|---|
| Entity page (BE-ENT-) | 37 | 29 | 6 | 2 |
| Add New Entity pop-up (BE-ADDENT-) | 43 | 34 | 9 | 0 |
| Onboarding wizard (BE-WIZ-) | 223 | 179 | 28 | 16 |

## Scripts

### TC-ADDENT-A11Y-01-POPUP-IS-A-MODAL-DIALOG — The Add New Entity pop-up is a modal dialog (role dialog, aria-modal) that closes with Esc and returns the user to the Entity page
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ADDENT-A11Y-01-POPUP-IS-A-MODAL-DIALOG.spec.ts`
- Notes: New (UI gap review 2026-10-14). Screen-reader and keyboard users depend on it.

### TC-ADDENT-ADDR-01-VALID-ADDRESS-ACCEPTED — A valid Address is accepted with no validation error
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ADDENT-ADDR-01-VALID-ADDRESS-ACCEPTED.spec.ts`
- Notes: Manual: TC_ADDENT_ADDR_01 (Business Address: PO-56 STREET, GYNE BUILDING). Nothing is submitted.

### TC-ADDENT-ADDR-02-EMPTY-ADDRESS-REJECTED — An empty Address shows "Address is required." and the pop-up cannot be submitted
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ADDENT-ADDR-02-EMPTY-ADDRESS-REJECTED.spec.ts`
- Notes: Manual: TC_ADDENT_ADDR_02. Live message: "Address is required."

### TC-ADDENT-ADDR-03-ADDRESS-100-CHARACTER-LIMIT — Address accepts 100 characters and cuts anything longer at 100
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ADDENT-ADDR-03-ADDRESS-100-CHARACTER-LIMIT.spec.ts`
- Notes: New (live-UI review 2026-10-14). The Address box takes at most 100 characters (maxlength 100): exactly 100 is accepted, a 101st is not accepted.

### TC-ADDENT-ADDR-04-LEADING-SPACES-BLOCKED-IN-ADDRESS — Spaces typed or pasted at the start of Address are not kept
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ADDENT-ADDR-04-LEADING-SPACES-BLOCKED-IN-ADDRESS.spec.ts`
- Notes: New (live-UI review 2026-10-14). Address does not start with a space: spaces typed or pasted in front of the text are removed (the box has a "no space at the start" rule).

### TC-ADDENT-ADDR-05-WHITESPACE-ONLY-ADDRESS-REJECTED — An Address made only of spaces is rejected like an empty one
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ADDENT-ADDR-05-WHITESPACE-ONLY-ADDRESS-REJECTED.spec.ts`
- Notes: New (live-UI review 2026-10-14). An Address made only of spaces is the same as an empty one and must be rejected. KNOWN DEFECT (UAT): "   " is accepted, no message is shown and Add Entity is enabled (see KI-BE-009).

### TC-ADDENT-CANCEL-01-CLOSE-CREATES-NO-ENTITY — Closing the pop-up with the x or Esc creates no entity and sends nothing to the server
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ADDENT-CANCEL-01-CLOSE-CREATES-NO-ENTITY.spec.ts`
- Notes: Manual: TC_ADDENT_CANCEL_01. LIVE: the pop-up has an x (and closes with Esc), no Cancel button. Closing creates no entity and sends nothing to the server.

### TC-ADDENT-CITY-01-VALID-CITY-ACCEPTED — A valid City is accepted with no validation error
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ADDENT-CITY-01-VALID-CITY-ACCEPTED.spec.ts`
- Notes: Manual: TC_ADDENT_CITY_01 (City: Sydney). Nothing is submitted.

### TC-ADDENT-CITY-02-EMPTY-CITY-REJECTED — An empty City shows "City is required." and the pop-up cannot be submitted
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ADDENT-CITY-02-EMPTY-CITY-REJECTED.spec.ts`
- Notes: Manual: TC_ADDENT_CITY_02. Live message: "City is required."

### TC-ADDENT-CITY-03-CITY-100-CHARACTER-LIMIT — City accepts 100 characters and cuts anything longer at 100
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ADDENT-CITY-03-CITY-100-CHARACTER-LIMIT.spec.ts`
- Notes: New (live-UI review 2026-10-14). The City box takes at most 100 characters (maxlength 100): exactly 100 is accepted, a 101st is not accepted.

### TC-ADDENT-CITY-04-LEADING-SPACES-BLOCKED-IN-CITY — Spaces typed or pasted at the start of City are not kept
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ADDENT-CITY-04-LEADING-SPACES-BLOCKED-IN-CITY.spec.ts`
- Notes: New (live-UI review 2026-10-14). City does not start with a space: spaces typed or pasted in front of the text are removed (the box has a "no space at the start" rule).

### TC-ADDENT-CITY-05-WHITESPACE-ONLY-CITY-REJECTED — A City made only of spaces is rejected like an empty one
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ADDENT-CITY-05-WHITESPACE-ONLY-CITY-REJECTED.spec.ts`
- Notes: New (live-UI review 2026-10-14). A City made only of spaces is the same as an empty one and must be rejected. KNOWN DEFECT (UAT): "   " is accepted, no message is shown and Add Entity is enabled (see KI-BE-009).

### TC-ADDENT-CITY-06-CITY-KEPT-AS-TYPED-IN-WIZARD — The City typed in the Add New Entity pop-up arrives unchanged in the wizard (or the pop-up refuses what the wizard cannot keep)
- Priority: High
- Type: Positive
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ADDENT-CITY-06-CITY-KEPT-AS-TYPED-IN-WIZARD.spec.ts`
- Notes: New (live-UI review 2026-10-14). The pop-up City box accepts digits and punctuation, but the wizard's City box only keeps letters, so what the user typed arrives changed ("Port 7 (North)" becomes "Port  North"). The two screens must agree. KNOWN DEFECT (see KI-BE-014). Nothing is created in UAT.

### TC-ADDENT-CLOSE-02-CLICK-OUTSIDE-KEEPS-POPUP-OPEN — Clicking outside the Add New Entity pop-up leaves it open with the typed values
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ADDENT-CLOSE-02-CLICK-OUTSIDE-KEEPS-POPUP-OPEN.spec.ts`
- Notes: New (live-UI review 2026-10-14). A click on the dimmed page behind the pop-up does not close it, so half-typed data is not lost by accident.

### TC-ADDENT-CLOSE-03-REOPEN-AFTER-CLOSE-IS-CONSISTENT — Reopening the pop-up after closing it shows a usable form whose Add Entity button matches what is filled in
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ADDENT-CLOSE-03-REOPEN-AFTER-CLOSE-IS-CONSISTENT.spec.ts`
- Notes: New (live-UI review 2026-10-14). After closing with Esc and opening again, the pop-up must be consistent: whatever it shows (the earlier values kept, or an empty form), Add Entity is enabled only when the form really is complete. LIVE: the earlier values are kept. Whether that is intended is an open question for the owner (OQ-6); the script records what it saw.

### TC-ADDENT-CUR-01-VALID-CURRENCY-SELECTED — Choosing a Currency from the list keeps the selection with no validation error
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ADDENT-CUR-01-VALID-CURRENCY-SELECTED.spec.ts`
- Notes: Manual: TC_ADDENT_CUR_01 (Currency: AED). The currency pill opens a list; the chosen value is kept.

### TC-ADDENT-CUR-02-CURRENCY-ALWAYS-SELECTED — Currency always has a value (AED by default), so it can never be left unselected
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ADDENT-CUR-02-CURRENCY-ALWAYS-SELECTED.spec.ts`
- Notes: Manual: TC_ADDENT_CUR_02 expects "Currency is required" when left unselected. LIVE: Currency is preselected (AED) and cannot be left empty, so there is no "required" message to see (same pattern as Query Type in the Help page).

### TC-ADDENT-DUP-01-DUPLICATE-BUSINESS-NAME-HANDLED — Submitting a Business Name that already exists is handled cleanly (a duplicate warning, or accepted by design) with no error and nothing created
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ADDENT-DUP-01-DUPLICATE-BUSINESS-NAME-HANDLED.spec.ts`
- Notes: Manual: TC_ADDENT_DUP_01 ("warn of a duplicate OR allow it by design: confirm with BA/Dev"). The pop-up only stores a draft in the browser (nothing reaches UAT), so submitting an existing name is safe. The scenario asserts the handling is clean either way; the observed behaviour is recorded in the report.

### TC-ADDENT-ERR-01-MESSAGE-DISAPPEARS-WHEN-FIELD-IS-CORRECTED — The required message of Business Name, Address and City disappears as soon as a value is typed
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ADDENT-ERR-01-MESSAGE-DISAPPEARS-WHEN-FIELD-IS-CORRECTED.spec.ts`
- Notes: New (UI gap review 2026-10-14). The message must not stay on screen after the user fixes the field.

### TC-ADDENT-INJ-01-SCRIPT-IN-BUSINESS-NAME-INERT — A script in Business Name runs nothing, is never rendered as markup and causes no error
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ADDENT-INJ-01-SCRIPT-IN-BUSINESS-NAME-INERT.spec.ts`
- Notes: Manual: TC_ADDENT_INJ_01. A script in Business Name must never run and never be rendered as markup, and no server error may appear. The pop-up only stores a draft in the browser (nothing reaches UAT). LIVE: the text is accepted as plain text and carried to the wizard, where it stays inert.

### TC-ADDENT-INJ-02-SCRIPT-IN-ADDRESS-AND-CITY-INERT — A script or image tag in Address and City runs nothing, is never rendered as markup and causes no error
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ADDENT-INJ-02-SCRIPT-IN-ADDRESS-AND-CITY-INERT.spec.ts`
- Notes: New (live-UI review 2026-10-14). Same rule as BE-ADDENT-INJ-01 for the Address and City boxes: markup is kept as plain text, never runs, never becomes page markup.

### TC-ADDENT-INJ-03-SQL-STRING-IN-ALL-FIELDS-INERT — SQL-style text in Business Name, Address and City is kept as plain text (City keeps its letters only) and causes no error
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ADDENT-INJ-03-SQL-STRING-IN-ALL-FIELDS-INERT.spec.ts`
- Notes: New (live-UI review 2026-10-14). SQL-style text in every box is just text: kept as typed, no server error, nothing breaks.

### TC-ADDENT-KEY-01-TAB-ORDER-FOLLOWS-FIELD-ORDER — The Tab key moves through the pop-up in field order, reaches Add Entity when it is enabled, and Esc closes it
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ADDENT-KEY-01-TAB-ORDER-FOLLOWS-FIELD-ORDER.spec.ts`
- Notes: New (live-UI review 2026-10-14). Keyboard use: Tab moves Business Name, Address, City, Currency, Buyer, Supplier, then Add Entity (once it is enabled); Esc closes.

### TC-ADDENT-KEY-02-ENTER-ON-INCOMPLETE-FORM-DOES-NOT-SUBMIT — Pressing Enter in an incomplete Add New Entity form submits nothing and the pop-up stays open
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ADDENT-KEY-02-ENTER-ON-INCOMPLETE-FORM-DOES-NOT-SUBMIT.spec.ts`
- Notes: New (UI gap review 2026-10-14). LIVE: Enter does not submit even a complete form (only the button does); the script covers the safe case.

### TC-ADDENT-NAME-01-VALID-BUSINESS-NAME-ACCEPTED — A valid Business Name is accepted with no validation error
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ADDENT-NAME-01-VALID-BUSINESS-NAME-ACCEPTED.spec.ts`
- Notes: Manual: TC_ADDENT_NAME_01 (Business Name: MILTON BUYERS). Nothing is submitted.

### TC-ADDENT-NAME-02-EMPTY-BUSINESS-NAME-REJECTED — An empty Business Name shows "Business Name is required" and the pop-up cannot be submitted
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ADDENT-NAME-02-EMPTY-BUSINESS-NAME-REJECTED.spec.ts`
- Notes: Manual: TC_ADDENT_NAME_02. Live message: "Business Name is required" (no full stop, unlike the Address and City messages). Nothing is submitted.

### TC-ADDENT-NAME-03-BUSINESS-NAME-100-CHARACTER-LIMIT — Business Name accepts 100 characters and cuts anything longer at 100
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ADDENT-NAME-03-BUSINESS-NAME-100-CHARACTER-LIMIT.spec.ts`
- Notes: New (live-UI review 2026-10-14). The Business Name box takes at most 100 characters (maxlength 100): exactly 100 is accepted, a 101st is not accepted.

### TC-ADDENT-NAME-04-LEADING-SPACES-BLOCKED-IN-BUSINESS-NAME — Spaces typed or pasted at the start of Business Name are not kept
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ADDENT-NAME-04-LEADING-SPACES-BLOCKED-IN-BUSINESS-NAME.spec.ts`
- Notes: New (live-UI review 2026-10-14). Business Name does not start with a space: spaces typed or pasted in front of the text are removed (the box has a "no space at the start" rule).

### TC-ADDENT-NAME-05-WHITESPACE-ONLY-BUSINESS-NAME-REJECTED — A Business Name made only of spaces is rejected like an empty one
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ADDENT-NAME-05-WHITESPACE-ONLY-BUSINESS-NAME-REJECTED.spec.ts`
- Notes: New (live-UI review 2026-10-14). A Business Name made only of spaces is the same as an empty one and must be rejected. KNOWN DEFECT (UAT): "   " is accepted, no message is shown and Add Entity is enabled (see KI-BE-009).

### TC-ADDENT-NAME-06-BUSINESS-NAME-MINIMUM-LENGTH — A Business Name of 2 characters cannot be submitted and one of 3 characters can
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ADDENT-NAME-06-BUSINESS-NAME-MINIMUM-LENGTH.spec.ts`
- Notes: New (live-UI review 2026-10-14). Business Name needs at least 3 characters: "AB" cannot be submitted, "ABC" can. (Address and City accept a single character.)

### TC-ADDENT-NAME-07-SHORT-NAME-MESSAGE-EXPLAINS-MINIMUM-LENGTH — A too-short Business Name shows a message about its length, not "is required"
- Priority: High
- Type: Positive
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ADDENT-NAME-07-SHORT-NAME-MESSAGE-EXPLAINS-MINIMUM-LENGTH.spec.ts`
- Notes: New (live-UI review 2026-10-14). A Business Name that is too short must be told why. KNOWN DEFECT (UAT): "AB" shows "Business Name is required" although a value was typed (see KI-BE-010).

### TC-ADDENT-NAME-08-NUMBERS-OR-SYMBOLS-ONLY-NAME-REJECTED — A Business Name made only of digits (12345) or only of symbols (!!!@@@###) cannot be submitted
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ADDENT-NAME-08-NUMBERS-OR-SYMBOLS-ONLY-NAME-REJECTED.spec.ts`
- Notes: New (UI gap review 2026-10-14). LIVE: both are accepted and Add Entity is enabled (see KI-BE-021).

### TC-ADDENT-NAME-09-TRAILING-SPACE-TRIMMED-IN-WIZARD — A Business Name typed with a trailing space arrives in the wizard without that space
- Priority: High
- Type: Edge
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ADDENT-NAME-09-TRAILING-SPACE-TRIMMED-IN-WIZARD.spec.ts`
- Notes: New (UI gap review 2026-10-14). KNOWN DEFECT (UAT): the trailing space is carried into the wizard Business Name (see KI-BE-024). Nothing is created in UAT (the pop-up only stores a browser draft).

### TC-ADDENT-OPEN-01-MODAL-OPENS-WITH-FIELDS — Add Entity (top button and left menu) opens the Add New Entity pop-up with Business Name, Address, City, Currency and Business Type
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ADDENT-OPEN-01-MODAL-OPENS-WITH-FIELDS.spec.ts`
- Notes: Manual: TC_ADDENT_OPEN_01 (fields: Business Name, Business Email Address, Business Address, City, Currency). LIVE (2026-10-13): the pop-up has Business Name, Address, City, Currency and a Business Type (Buyer / Supplier) toggle, and NO e-mail field. The e-mail cases (BE-ADDENT-EMAIL-01 / 02) are blocked for that reason; whether the manual case is outdated or the field is missing needs the owner.

### TC-ADDENT-OPEN-02-DIRECT-LINK-OPENS-POPUP — Opening the /entity#addEntity address directly shows the Add New Entity pop-up over the Entity page
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ADDENT-OPEN-02-DIRECT-LINK-OPENS-POPUP.spec.ts`
- Notes: New (live-UI review 2026-10-14). The left-menu item "Add Entity" is the link /entity#addEntity; opening that address directly opens the Add New Entity pop-up over the Entity page.

### TC-ADDENT-RESP-01-POPUP-FITS-MOBILE-SCREEN — On a phone-sized screen the Add New Entity pop-up fits the screen and can be filled and submitted
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ADDENT-RESP-01-POPUP-FITS-MOBILE-SCREEN.spec.ts`
- Notes: New (live-UI review 2026-10-14). At a phone width (390 x 844) the pop-up fits the screen, every field is reachable and Add Entity can be pressed.

### TC-ADDENT-SPEC-01-SPECIAL-CHARACTERS-AND-UNICODE-ACCEPTED — Business Name, Address and City accept punctuation, accented letters and Arabic text
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ADDENT-SPEC-01-SPECIAL-CHARACTERS-AND-UNICODE-ACCEPTED.spec.ts`
- Notes: New (live-UI review 2026-10-14). Real business names and addresses contain & . , ( ) # - ' and non-English letters (ñ, Arabic): they are kept as typed and raise no message.

### TC-ADDENT-SUBMIT-01-ENABLED-ONLY-WHEN-EVERY-REQUIRED-FIELD-IS-SET — Add Entity is disabled whenever any one required field is empty and enabled when all are set
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ADDENT-SUBMIT-01-ENABLED-ONLY-WHEN-EVERY-REQUIRED-FIELD-IS-SET.spec.ts`
- Notes: New (live-UI review 2026-10-14). Add Entity is enabled only when Business Name, Address, City and Business Type are all set (Currency always has AED).

### TC-ADDENT-SUBMIT-02-DOUBLE-CLICK-SUBMITS-ONCE — A double-click on Add Entity opens the onboarding wizard once, like a single click, and Back returns to the Entity page
- Priority: High
- Type: Positive
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ADDENT-SUBMIT-02-DOUBLE-CLICK-SUBMITS-ONCE.spec.ts`
- Notes: New (live-UI review 2026-10-14). A double-click on Add Entity must behave like a single click: the onboarding wizard opens once and Back returns to the Entity page. KNOWN DEFECT (UAT): after a double-click the user stays on the Entity page and no wizard opens at all (see KI-BE-015). Nothing is created in UAT.

### TC-ADDENT-TYPE-01-BUSINESS-TYPE-REQUIRED — Add Entity stays disabled until a Business Type (Buyer or Supplier) is chosen
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ADDENT-TYPE-01-BUSINESS-TYPE-REQUIRED.spec.ts`
- Notes: New (live-UI review 2026-10-14). Business Type (Buyer / Supplier) is a required choice with no default: with Business Name, Address and City filled but no type chosen Add Entity stays disabled; choosing either type enables it.

### TC-ADDENT-TYPE-02-ONLY-ONE-TYPE-SELECTED — Choosing Buyer or Supplier selects exactly one of them at a time
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ADDENT-TYPE-02-ONLY-ONE-TYPE-SELECTED.spec.ts`
- Notes: New (live-UI review 2026-10-14). Buyer and Supplier are a pair: choosing one deselects the other, and clicking the chosen one again keeps it chosen.

### TC-ADDENT-TYPE-03-BUYER-SUBMIT-STARTS-ONBOARDING — Submitting the Add New Entity pop-up as a Buyer opens the onboarding wizard or adds the entity to the list
- Priority: High
- Type: Positive
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ADDENT-TYPE-03-BUYER-SUBMIT-STARTS-ONBOARDING.spec.ts`
- Notes: New (live-UI review 2026-10-14). Submitting the pop-up with Business Type = Buyer must start something: the onboarding wizard (as it does for Supplier) or a new card on the list. LIVE: the browser draft is stored with businessRole BUYER and the pop-up closes, but nothing opens and no card appears. KNOWN DEFECT (see KI-BE-008). Nothing is created in UAT: the submit only stores a draft in the browser session.

### TC-ADDENT-UI-01-POPUP-LABELS-MARKERS-LIMITS-AND-INITIAL-STATE — The Add New Entity pop-up opens with * on all five labels, a 100-character limit on the three text boxes, AED selected, no Business Type chosen and Add Entity disabled
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ADDENT-UI-01-POPUP-LABELS-MARKERS-LIMITS-AND-INITIAL-STATE.spec.ts`
- Notes: New (UI gap review 2026-10-14). UI ground truth captured 2026-10-14.

### TC-ENT-API-01-LIST-FAILURE-SHOWS-ERROR-NOT-EMPTY-STATE — When the entity list cannot be loaded the page shows an error message, not "No Entities found"
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ENT-API-01-LIST-FAILURE-SHOWS-ERROR-NOT-EMPTY-STATE.spec.ts`
- Notes: New (live-UI review 2026-10-14). When the entity list request fails (answered locally with HTTP 500) the page must say something went wrong; it must not claim the account has no entities. KNOWN DEFECT (UAT): the page shows the normal empty state "No Entities found" (see KI-BE-006).

### TC-ENT-CARD-01-CARD-SHOWS-ALL-SECTIONS — An entity card shows its name, status badge and all six information sections
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ENT-CARD-01-CARD-SHOWS-ALL-SECTIONS.spec.ts`
- Notes: Manual: TC_ENT_CARD_01 (entity MILTON BUYERS, APPROVED). LIVE (Buyer): there is no Bank Account Information section and the connected list is called Connected Suppliers.

### TC-ENT-CARD-02-BADGE-MATCHES-ACTUAL-STATUS — Every entity card shows a status badge that matches the entity's real approval and PSP status
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ENT-CARD-02-BADGE-MATCHES-ACTUAL-STATUS.spec.ts`
- Notes: Manual: TC_ENT_CARD_02. Each card's badge must reflect the entity's real status (API data). Approved: APPROVED (BPSP entities also show BPSP SUPPLIER). KNOWN DEFECT (UAT): the third entity (not approved, KYC pending, PSP not verified) shows NO status badge at all.

### TC-ENT-CARD-03-BASIC-INFO-FIELDS-COMPLETE — Basic Information shows Customer ID, License Number, Mobile, Location, Address, Currency, Created and Updated with non-empty values
- Priority: High
- Type: Positive
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ENT-CARD-03-BASIC-INFO-FIELDS-COMPLETE.spec.ts`
- Notes: Manual: TC_ENT_CARD_03. All Basic Information fields show non-empty values. Some values are masked (****9384), which is fine. KNOWN DEFECT (UAT data): the approved entity MILTON BUYERS (id 6) has an empty Customer ID (the API returns customerUniqueId null); the BPSP entity shows FCP-UAE-38.

### TC-ENT-CARD-04-VERIFICATION-STATUS-AND-CONTACTS — An approved entity shows KYC Verified as YES and lists both verifiers with e-mail and assigned date
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ENT-CARD-04-VERIFICATION-STATUS-AND-CONTACTS.spec.ts`
- Notes: LIVE (Buyer): only KYC Verified is shown (no PSP Verified). Manual: TC_ENT_CARD_04 ("PSP Verified by / KYC Verified by"). LIVE: the Verification Status section shows KYC Verified as YES/NO, and the verifier names with e-mail and assigned date are in the Contact Information section next to it.

### TC-ENT-CARD-05-STAKEHOLDERS-FIELDS-AND-SHARES — Stakeholders show all seven fields and their share percentages are valid and total at most 100%
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ENT-CARD-05-STAKEHOLDERS-FIELDS-AND-SHARES.spec.ts`
- Notes: Manual: TC_ENT_CARD_05. Each stakeholder shows Name, Date of Birth, Nationality, Residency, Share Percentage, ID Type and ID Number; shares are valid and never add up to more than 100%. (The card lists only SANTA AIRLINES at 38%, so a total of 100% is not expected here.)

### TC-ENT-CARD-06-CONNECTED-BUYERS-COUNT-AND-SEE-ALL — The Connected Buyers header count matches the buyers shown: up to three chips, SEE ALL for more, and an empty message for none
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ENT-CARD-06-CONNECTED-BUYERS-COUNT-AND-SEE-ALL.spec.ts`
- Notes: Manual: TC_ENT_CARD_06 ("count equals the number of chips"). LIVE: a card shows at most three buyer chips; when the entity has more, a SEE ALL button opens the Buyers page. An entity with no buyers says "No Client Details found".

### TC-ENT-CARD-08-UPLOADED-DOCUMENTS-LISTED-AND-OPEN — Uploaded Documents lists every document with its file name and clicking a document opens or downloads it
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ENT-CARD-08-UPLOADED-DOCUMENTS-LISTED-AND-OPEN.spec.ts`
- Notes: Manual: TC_ENT_CARD_08. LIVE (Buyer): only the Commercial License Proof and the Articles of Association are listed (no logo, invoice or payment file). All uploaded documents are listed by file name and clicking one opens or downloads it.

### TC-ENT-CARD-09-BROKEN-DOCUMENT-SHOWS-GRACEFUL-ERROR — A document whose file cannot be loaded shows a clear error and the Entity page keeps working
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ENT-CARD-09-BROKEN-DOCUMENT-SHOWS-GRACEFUL-ERROR.spec.ts`
- Notes: Manual: TC_ENT_CARD_09. A document that cannot be loaded (simulated: GET /auth/business/business-docs/<id> answers 404) must give a clear message, not a crash or a raw error. KNOWN DEFECT (UAT): nothing at all is shown to the user when the document cannot be loaded (no message, no toast); the click silently does nothing.

### TC-ENT-CARD-10-DATES-AND-CONTACTS-ARE-VALID — Created, Updated and Assigned dates are real dates, contact e-mails are well formed and no value is broken
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ENT-CARD-10-DATES-AND-CONTACTS-ARE-VALID.spec.ts`
- Notes: New (live-UI review 2026-10-14). Data quality on the first card: Created and Updated are real dates (Updated is not before Created), every "Assigned" date is a real date, contact e-mails are well formed, and no field shows a broken value (undefined, null, NaN, Invalid Date).

### TC-ENT-DEFECT-01-SUBMIT-ADDS-ENTITY-ON-LIST — After a valid Add New Entity submit the user stays on the Entity list and the new entity appears as a card, not in the full onboarding wizard
- Priority: High
- Type: Positive
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ENT-DEFECT-01-SUBMIT-ADDS-ENTITY-ON-LIST.spec.ts`
- Notes: Manual: TC_ENT_DEFECT_01 (confirmed in the manual recording: "raise as a bug; expected behaviour to be confirmed with BA/Product"). EXPECTED: submitting a valid Add New Entity pop-up adds the new entity as a card on the Entity list (the user stays on the Entity page). ACTUAL (UAT 2026-10-13): the application redirects the user into the full multi-step onboarding wizard ("Hi MILTON BUYERS! Welcome to AmpliFi..."). Onl

### TC-ENT-DEFECT-02-ENTERED-DATA-CARRIED-INTO-WIZARD — The Business Name, Address and City entered in the pop-up are pre-filled correctly in the wizard's Business Info step
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ENT-DEFECT-02-ENTERED-DATA-CARRIED-INTO-WIZARD.spec.ts`
- Notes: Manual: TC_ENT_DEFECT_02. Whatever the user entered in the Add New Entity pop-up must reach the onboarding wizard's Business Info step without loss or mix-up. LIVE: the app opens the wizard by itself (that redirect is BE-ENT-DEFECT-01); if it ever does not, the script opens it by address.

### TC-ENT-DEFECT-03-STEPPER-SHOWS-ONE-CURRENT-STEP — For a new entity the wizard stepper highlights only Business Info; every other step looks pending
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ENT-DEFECT-03-STEPPER-SHOWS-ONE-CURRENT-STEP.spec.ts`
- Notes: Manual: TC_ENT_DEFECT_03. The wizard stepper must not show several steps as active or complete at once for a brand-new entity. Only the current step is highlighted. The stepper lists a "Business Details" group heading and nine steps (Business Info ... Review & Submit; the Buyer wizard has no Bank step).

### TC-ENT-DEFECT-04-ABANDONED-DRAFT-LEAVES-NO-ENTITY — After submitting the pop-up and abandoning the wizard the entity list, tiles and account data are unchanged
- Priority: High
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ENT-DEFECT-04-ABANDONED-DRAFT-LEAVES-NO-ENTITY.spec.ts`
- Notes: Manual: TC_ENT_DEFECT_04. Starting Add New Entity and abandoning the wizard must leave no orphaned entity or draft record on the account. The submit only stores a browser draft, so the check is: after abandoning, the account's entity count and API data are unchanged.

### TC-ENT-DEFECT-05-WIZARD-BUSINESS-INFO-NO-OVERLAP — No two fields on the wizard's Business Info step overlap and every placeholder is fully visible
- Priority: High
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ENT-DEFECT-05-WIZARD-BUSINESS-INFO-NO-OVERLAP.spec.ts`
- Notes: Manual: TC_ENT_DEFECT_05 (overlapping labels and fields on the Business Info step reached through the defect redirect). Checks that no two fields overlap and that no label text is cut off or hidden behind another element.

### TC-ENT-EMPTY-01-NO-ENTITIES-EMPTY-STATE — An account with no entities shows "No Entities found" with an Add Entity call to action
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ENT-EMPTY-01-NO-ENTITIES-EMPTY-STATE.spec.ts`
- Notes: Manual: TC_ENT_EMPTY_01. No account with zero entities exists on UAT (entities cannot be deleted), so the entity list request is answered locally with an empty list. LIVE (2026-10-14): the page shows the building icon and "No Entities found"; the summary tiles are hidden; the top "Add Entity" button is the call to action.

### TC-ENT-EYE-02-EVERY-MASKED-VALUE-CAN-BE-REVEALED — Every masked value on the first card can be revealed and masked again
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ENT-EYE-02-EVERY-MASKED-VALUE-CAN-BE-REVEALED.spec.ts`
- Notes: New (live-UI review 2026-10-14). Every eye icon on the first card (licence, mobile, date of birth, ID number, and the bank account number, IBAN and account name of each account) reveals its own value and can be hidden again.

### TC-ENT-EYE-03-REVEAL-FAILURE-KEEPS-VALUE-MASKED — When revealing a value fails the value stays masked, a message is shown and the page keeps working
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ENT-EYE-03-REVEAL-FAILURE-KEEPS-VALUE-MASKED.spec.ts`
- Notes: New (live-UI review 2026-10-14). If the reveal request fails (answered locally with HTTP 500) the value must stay masked, the user must see a message and the page must keep working. LIVE: the page shows "Unable to show" next to the value.

### TC-ENT-GUARD-01-SIGNED-OUT-VISIT-REDIRECTS-TO-LOGIN — Opening the Entity page without being signed in goes to the login page and shows no entity data
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ENT-GUARD-01-SIGNED-OUT-VISIT-REDIRECTS-TO-LOGIN.spec.ts`
- Notes: New (live-UI review 2026-10-14). The Entity page holds bank accounts and stakeholders: a visitor with no session must land on the login page, never see data.

### TC-ENT-HDR-01-PAGE-HEADER-AND-SIDEBAR-SHOW-CONTEXT — The Entity page header shows the page name, the Add Entity button and the currency, and the sidebar shows the signed-in entity with Change Entity
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ENT-HDR-01-PAGE-HEADER-AND-SIDEBAR-SHOW-CONTEXT.spec.ts`
- Notes: New (UI gap review 2026-10-14). UI ground truth captured 2026-10-14.

### TC-ENT-MASK-01-SENSITIVE-VALUES-MASKED-BY-DEFAULT — Licence number, mobile, date of birth, ID number and bank details are masked when the page loads, each with an eye icon
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ENT-MASK-01-SENSITIVE-VALUES-MASKED-BY-DEFAULT.spec.ts`
- Notes: LIVE (Buyer): four masked values (licence number, mobile, date of birth, ID number); there are no bank details. New (live-UI review 2026-10-14). The licence number, mobile, date of birth, ID number, bank account number, IBAN and account name are shown masked (****9384) and each has an eye icon to reveal it. No full value may be in the page before the user asks for it.

### TC-ENT-MOCK-01-SCRIPT-IN-ENTITY-NAME-INERT — A business name that contains HTML or a script is shown as plain text on the entity card and runs nothing
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ENT-MOCK-01-SCRIPT-IN-ENTITY-NAME-INERT.spec.ts`
- Notes: New (UI gap review 2026-10-14). The list answer is changed locally (names only); nothing is written.

### TC-ENT-MOCK-02-TWELVE-ENTITIES-ALL-LISTED-AND-COUNTED — An account with 12 entities lists 12 numbered cards and the Total Businesses tile reads 12
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ENT-MOCK-02-TWELVE-ENTITIES-ALL-LISTED-AND-COUNTED.spec.ts`
- Notes: New (UI gap review 2026-10-14). The list answer is repeated locally; nothing is written.

### TC-ENT-MOCK-03-VERY-LONG-ENTITY-NAME-KEEPS-LAYOUT — A business name of 200 characters without spaces does not push the Entity page sideways
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ENT-MOCK-03-VERY-LONG-ENTITY-NAME-KEEPS-LAYOUT.spec.ts`
- Notes: New (UI gap review 2026-10-14). The list answer is changed locally (name only).

### TC-ENT-MOCK-04-CARD-WITHOUT-BANKS-STAKEHOLDERS-DOCUMENTS-SHOWS-CLEAN-PAGE — A card with no bank accounts, no stakeholders and no documents opens without errors and without "undefined" or "null" text
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ENT-MOCK-04-CARD-WITHOUT-BANKS-STAKEHOLDERS-DOCUMENTS-SHOWS-CLEAN-PAGE.spec.ts`
- Notes: New (UI gap review 2026-10-14). The list answer is changed locally (the three lists emptied).

### TC-ENT-MULTI-01-CARDS-ARE-INDEPENDENT — Each of the three registered entities is a separate card with its own data and no data bleeding between cards
- Priority: Medium
- Type: Positive
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/Not Executed/BE-ENT-MULTI-01-CARDS-ARE-INDEPENDENT.spec.ts`
- Notes: Manual: TC_ENT_MULTI_01. Blocked: the Buyer account has one entity only, so the behaviour between several cards cannot be checked on the live page. (The list is not changed locally for this check.)

### TC-ENT-NAV-01-ENTITY-MENU-IS-ACTIVE — On the Entity page the Entity item in the left menu is highlighted as the active module
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ENT-NAV-01-ENTITY-MENU-IS-ACTIVE.spec.ts`
- Notes: Manual: TC_ENT_NAV_01.

### TC-ENT-REFRESH-01-REFRESH-KEEPS-LIST-AND-TILES — Refreshing the Entity page keeps the user signed in with the same tiles and entity cards
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ENT-REFRESH-01-REFRESH-KEEPS-LIST-AND-TILES.spec.ts`
- Notes: New (live-UI review 2026-10-14). A refresh keeps the user on the Entity page, signed in, with the same tiles and cards (the first card open again).

### TC-ENT-RESP-01-PAGE-FITS-MOBILE-SCREEN — On a phone-sized screen the Entity page has no sideways scroll, a menu button, the Add Entity button and cards that fit the width
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ENT-RESP-01-PAGE-FITS-MOBILE-SCREEN.spec.ts`
- Notes: New (live-UI review 2026-10-14). At a phone width (390 x 844) the page has no sideways scroll, the menu moves behind a menu button and the entity cards fit the screen.

### TC-ENT-SELECT-01-ENTITY-SELECTION-LISTS-ENTITIES-WITH-STATUS — The Entity Selection pop-up lists each entity with its role and approval status, and the Approved count matches the Approved tile
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ENT-SELECT-01-ENTITY-SELECTION-LISTS-ENTITIES-WITH-STATUS.spec.ts`
- Notes: New (live-UI review 2026-10-14). "Change Entity" (bottom of the left menu) opens "Entity Selection": every entity with its role badge (SUPPLIER / BPSP SUPPLIER) and an Approved / Not Approved pill. It also lists entities still in onboarding, so it can have more rows than the Entity page.

### TC-ENT-SELECT-02-SELECTION-REGION-TABS-FILTER-LIST — The region tabs in Entity Selection filter the list and an empty region says so
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ENT-SELECT-02-SELECTION-REGION-TABS-FILTER-LIST.spec.ts`
- Notes: New (live-UI review 2026-10-14). Entity Selection has region tabs (Western Europe, GCC). GCC is open by default and holds the entities; Western Europe has none for this account and says "No business entities for this region."

### TC-ENT-SELECT-03-ADD-NEW-ENTITY-IN-SELECTION-OPENS-POPUP — The Add New Entity button inside Entity Selection opens the Add New Entity pop-up
- Priority: High
- Type: Positive
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ENT-SELECT-03-ADD-NEW-ENTITY-IN-SELECTION-OPENS-POPUP.spec.ts`
- Notes: New (live-UI review 2026-10-14). Entity Selection has its own "Add New Entity" button. Expected: it opens the Add New Entity pop-up. KNOWN DEFECT (UAT): the Entity Selection pop-up closes and nothing opens (see KI-BE-007).

### TC-ENT-SESSION-01-EXPIRED-SESSION-SENDS-USER-TO-LOGIN — When the list request answers 401 (session expired) the Entity page sends the user to the login page
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ENT-SESSION-01-EXPIRED-SESSION-SENDS-USER-TO-LOGIN.spec.ts`
- Notes: New (UI gap review 2026-10-14). The 401 is simulated locally; the real session is untouched.

### TC-ENT-STATS-01-SUMMARY-TILES-MATCH-CARDS — Total Businesses, Approved and Pending KYC tiles match the entity cards and their statuses
- Priority: High
- Type: Positive
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ENT-STATS-01-SUMMARY-TILES-MATCH-CARDS.spec.ts`
- Notes: Manual: TC_ENT_STATS_01. The tiles must match the cards and each entity's approval / PSP status (data from the same API the page uses). KNOWN DEFECT (UAT, rule unconfirmed with the BA): "Pending KYC" shows 2 although only one of the three entities is not PSP verified.

### TC-ENT-STATS-02-ZERO-ENTITIES-STATS-BAR-STABLE — With zero entities the stats bar shows zeros (or is hidden) without errors, consistent with the empty state
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ENT-STATS-02-ZERO-ENTITIES-STATS-BAR-STABLE.spec.ts`
- Notes: Manual: TC_ENT_STATS_02. Answered locally with an empty entity list (see BE-ENT-EMPTY-01-NO-ENTITIES-EMPTY-STATE). LIVE (2026-10-14): with no entities the three summary tiles are not shown at all, which the manual case accepts ("shows 0 for all tiles, or is hidden").

### TC-ENT-TOGGLE-01-CARD-HEADER-COLLAPSES-AND-EXPANDS — The first entity card starts open, the others closed, and a click on the header collapses and expands a card
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-ENT-TOGGLE-01-CARD-HEADER-COLLAPSES-AND-EXPANDS.spec.ts`
- Notes: New (live-UI review 2026-10-14). The first card is open when the page loads and the others are closed; clicking a card's header collapses or expands it.

### TC-ENT-TOGGLE-02-SEVERAL-CARDS-CAN-BE-OPEN-TOGETHER — Opening a second or third card does not close the first, and closing one leaves the others as they are
- Priority: Medium
- Type: Positive
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/Not Executed/BE-ENT-TOGGLE-02-SEVERAL-CARDS-CAN-BE-OPEN-TOGETHER.spec.ts`
- Notes: Manual: TC_ENT_TOGGLE_02. Blocked: the Buyer account has one entity only, so the behaviour between several cards cannot be checked on the live page. (The list is not changed locally for this check.)

### TC-WIZ-ADMIN-EIDCOPY-U01-EMIRATES-ID-COPY-CLEAN-FILE-ACCEPTED — A clean file is scanned and accepted for Emirates ID Copy
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-ADMIN-EIDCOPY-U01-EMIRATES-ID-COPY-CLEAN-FILE-ACCEPTED.spec.ts`
- Notes: Manual: TC_ADMIN_EIDCOPY_U01.

### TC-WIZ-ADMIN-EIDCOPY-U02-EMIRATES-ID-COPY-REQUIRED — Emirates ID Copy is mandatory: without a file the step cannot be completed
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-ADMIN-EIDCOPY-U02-EMIRATES-ID-COPY-REQUIRED.spec.ts`
- Notes: Manual: TC_ADMIN_EIDCOPY_U02.

### TC-WIZ-ADMIN-EIDCOPY-U03-EMIRATES-ID-COPY-MALWARE-REJECTED — The EICAR test file is detected and rejected for Emirates ID Copy with a clear message
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-ADMIN-EIDCOPY-U03-EMIRATES-ID-COPY-MALWARE-REJECTED.spec.ts`
- Notes: Manual: TC_ADMIN_EIDCOPY_U03.

### TC-WIZ-ADMIN-EIDCOPY-U04-EMIRATES-ID-COPY-UNSUPPORTED-FORMAT-REJECTED — A file in an unsupported format (.exe) is rejected for Emirates ID Copy with a message naming the allowed formats
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-ADMIN-EIDCOPY-U04-EMIRATES-ID-COPY-UNSUPPORTED-FORMAT-REJECTED.spec.ts`
- Notes: Manual: TC_ADMIN_EIDCOPY_U04.

### TC-WIZ-ADMIN-EIDCOPY-U05-EMIRATES-ID-COPY-OVERSIZE-REJECTED — A file larger than 1 MB is rejected for Emirates ID Copy with a size message
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-ADMIN-EIDCOPY-U05-EMIRATES-ID-COPY-OVERSIZE-REJECTED.spec.ts`
- Notes: Manual: TC_ADMIN_EIDCOPY_U05.

### TC-WIZ-ADMIN-EIDCOPY-U06-EMIRATES-ID-COPY-CORRUPT-FILE-REJECTED — A corrupted file is rejected for Emirates ID Copy with a clear message
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-ADMIN-EIDCOPY-U06-EMIRATES-ID-COPY-CORRUPT-FILE-REJECTED.spec.ts`
- Notes: Manual: TC_ADMIN_EIDCOPY_U06.

### TC-WIZ-ADMIN-EIDCOPY-U07-EMIRATES-ID-COPY-REPLACE-FILE-UPDATES-NAME — Choosing a second file for Emirates ID Copy replaces the first and shows the new file name
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-ADMIN-EIDCOPY-U07-EMIRATES-ID-COPY-REPLACE-FILE-UPDATES-NAME.spec.ts`
- Notes: New (UI gap review 2026-10-14). The file box can be used again without clearing it first (scan answered locally).

### TC-WIZ-ADMIN-EIDCOPY-U08-EMIRATES-ID-COPY-CLEAR-FILE-REMOVES-IT-AND-REQUIRES-AGAIN — Clearing the file of Emirates ID Copy with the x icon removes it and the field is mandatory again
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-ADMIN-EIDCOPY-U08-EMIRATES-ID-COPY-CLEAR-FILE-REMOVES-IT-AND-REQUIRES-AGAIN.spec.ts`
- Notes: New (UI gap review 2026-10-14). The x icon next to the file name must really remove the file (scan answered locally).

### TC-WIZ-ADMIN-EIDNUM-01-VALID-EMIRATES-ID-NUMBER-ACCEPTED — A valid Emirates ID Number is accepted with no validation error
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-ADMIN-EIDNUM-01-VALID-EMIRATES-ID-NUMBER-ACCEPTED.spec.ts`
- Notes: Manual: TC_ADMIN_EIDNUM_01. LIVE: A numeric field of at most 15 digits: the dashes in "784-1990-1234567-1" cannot be typed.

### TC-WIZ-ADMIN-EIDNUM-02-EMPTY-EMIRATES-ID-NUMBER-REJECTED — An empty Emirates ID Number shows a "required" message and the step cannot be completed
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-ADMIN-EIDNUM-02-EMPTY-EMIRATES-ID-NUMBER-REJECTED.spec.ts`
- Notes: Manual: TC_ADMIN_EIDNUM_02.

### TC-WIZ-ADMIN-EIDNUM-03-INVALID-EMIRATES-ID-NUMBER-REJECTED — An invalid Emirates ID Number (784) is rejected with a message and the step cannot be completed
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-ADMIN-EIDNUM-03-INVALID-EMIRATES-ID-NUMBER-REJECTED.spec.ts`
- Notes: Manual: TC_ADMIN_EIDNUM_03. LIVE: The live field is numeric (letters cannot be typed), so a too-short number is used for the invalid case.

### TC-WIZ-ADMIN-EIDNUM-04-DUPLICATE-EMIRATES-ID-NUMBER-REJECTED — A Emirates ID Number that is already used is rejected (needs a real save)
- Priority: Medium
- Type: Negative
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/Not Executed/BE-WIZ-ADMIN-EIDNUM-04-DUPLICATE-EMIRATES-ID-NUMBER-REJECTED.spec.ts`
- Notes: Manual: TC_ADMIN_EIDNUM_04. BLOCKED: Blocked: whether a repeated Emirates ID Number is refused is decided by the server when the draft is saved. A real save creates a real entity that cannot be deleted from UAT, so this is not tested. (The wizard saves nothing locally.)

### TC-WIZ-ADMIN-EIDNUM-05-EMIRATES-ID-MUST-BE-EXACTLY-15-DIGITS — An Emirates ID Number of 14 or 16 digits is rejected with "must be exactly 15 digits" and one of 15 digits is accepted
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-ADMIN-EIDNUM-05-EMIRATES-ID-MUST-BE-EXACTLY-15-DIGITS.spec.ts`
- Notes: New (UI gap review 2026-10-14). Boundary of the Emirates ID length.

### TC-WIZ-ADMIN-MAIL-01-VALID-ADMIN-EMAIL-ACCEPTED — A valid Admin Email ID is accepted with no validation error
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-ADMIN-MAIL-01-VALID-ADMIN-EMAIL-ACCEPTED.spec.ts`
- Notes: New (live-UI review 2026-10-14): the Account Admin step has an "Admin Email ID" box that the manual suite covers only for the pre-fill case.

### TC-WIZ-ADMIN-MAIL-02-EMPTY-ADMIN-EMAIL-REJECTED — An empty Admin Email ID shows a "required" message and the step cannot be completed
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-ADMIN-MAIL-02-EMPTY-ADMIN-EMAIL-REJECTED.spec.ts`
- Notes: New (live-UI review 2026-10-14). LIVE message: "Admin Email is required."

### TC-WIZ-ADMIN-MAIL-03-INVALID-ADMIN-EMAIL-REJECTED — A malformed Admin Email ID shows "Invalid Email format." and the step cannot be completed
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-ADMIN-MAIL-03-INVALID-ADMIN-EMAIL-REJECTED.spec.ts`
- Notes: New (live-UI review 2026-10-14). LIVE message: "Invalid Email format." for abc, a@b, a@b.c, user@@x.com and "user name@x.com".

### TC-WIZ-ADMIN-MAIL-04-OVERLONG-ADMIN-EMAIL-REJECTED — An Admin Email ID longer than 254 characters is cut or rejected with a message
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-ADMIN-MAIL-04-OVERLONG-ADMIN-EMAIL-REJECTED.spec.ts`
- Notes: New (live-UI review 2026-10-14). An e-mail address is at most 254 characters long. KNOWN DEFECT (UAT, limit unconfirmed with the BA): a 257-character address is accepted with no message and the box has no length limit (see KI-BE-011).

### TC-WIZ-ADMIN-MAIL-05-PLUS-ADDRESS-ACCEPTED — An Admin Email ID with a plus tag (name+uat@company.com) is accepted and the step completes
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-ADMIN-MAIL-05-PLUS-ADDRESS-ACCEPTED.spec.ts`
- Notes: New (UI gap review 2026-10-14). A valid but unusual address is not refused.

### TC-WIZ-ADMIN-MCC-01-ADMIN-COUNTRY-CODE-OPTIONS-AND-DEFAULT — The admin mobile country code defaults to +971 and offers the supported codes
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-ADMIN-MCC-01-ADMIN-COUNTRY-CODE-OPTIONS-AND-DEFAULT.spec.ts`
- Notes: New (live-UI review 2026-10-14). The Admin Mobile Number has the same country-code list as Business Info: +971 preselected, 13 codes.

### TC-WIZ-ADMIN-MOBILE-01-VALID-ADMIN-MOBILE-NUMBER-ACCEPTED — A valid Admin Mobile Number is accepted with no validation error
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-ADMIN-MOBILE-01-VALID-ADMIN-MOBILE-NUMBER-ACCEPTED.spec.ts`
- Notes: Manual: TC_ADMIN_MOBILE_01. LIVE: Nine digits; the country code is a separate list (+971 by default).

### TC-WIZ-ADMIN-MOBILE-02-EMPTY-ADMIN-MOBILE-NUMBER-REJECTED — An empty Admin Mobile Number shows a "required" message and the step cannot be completed
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-ADMIN-MOBILE-02-EMPTY-ADMIN-MOBILE-NUMBER-REJECTED.spec.ts`
- Notes: Manual: TC_ADMIN_MOBILE_02.

### TC-WIZ-ADMIN-MOBILE-03-INVALID-ADMIN-MOBILE-NUMBER-REJECTED — An invalid Admin Mobile Number (123 / 37845abc4) is rejected with a message and the step cannot be completed
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-ADMIN-MOBILE-03-INVALID-ADMIN-MOBILE-NUMBER-REJECTED.spec.ts`
- Notes: Manual: TC_ADMIN_MOBILE_03.

### TC-WIZ-ADMIN-MOBILE-04-EIGHT-DIGITS-REJECTED-NINE-ACCEPTED — An Admin Mobile Number of 8 digits is rejected and one of 9 digits is accepted
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-ADMIN-MOBILE-04-EIGHT-DIGITS-REJECTED-NINE-ACCEPTED.spec.ts`
- Notes: New (UI gap review 2026-10-14). Boundary of the UAE number length (+971 selected).

### TC-WIZ-ADMIN-NAME-01-VALID-ADMIN-NAME-ACCEPTED — A valid Admin Name is accepted with no validation error
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-ADMIN-NAME-01-VALID-ADMIN-NAME-ACCEPTED.spec.ts`
- Notes: Manual: TC_ADMIN_NAME_01. LIVE: Admin Name is a free-text field (letters only, at most 50), not a dropdown of existing admins.

### TC-WIZ-ADMIN-NAME-02-EMPTY-ADMIN-NAME-REJECTED — An empty Admin Name shows a "required" message and the step cannot be completed
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-ADMIN-NAME-02-EMPTY-ADMIN-NAME-REJECTED.spec.ts`
- Notes: Manual: TC_ADMIN_NAME_02.

### TC-WIZ-ADMIN-NAME-04-WHITESPACE-ONLY-ADMIN-NAME-REJECTED — Admin Name made of spaces only is treated as empty: a "required" message shows and the step cannot be completed
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-ADMIN-NAME-04-WHITESPACE-ONLY-ADMIN-NAME-REJECTED.spec.ts`
- Notes: New (UI gap review 2026-10-14). Spaces are not a value: the box drops them, so the field is empty and mandatory.

### TC-WIZ-ADMIN-NAME-05-NAME-WITH-ACCENT-APOSTROPHE-HYPHEN-KEPT — Admin Name keeps legitimate characters (José Müller, O'Brien-Smith) as typed, or the box says why it cannot
- Priority: High
- Type: Edge
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-ADMIN-NAME-05-NAME-WITH-ACCENT-APOSTROPHE-HYPHEN-KEPT.spec.ts`
- Notes: New (UI gap review 2026-10-14). A real name is not altered silently. LIVE: same letters are dropped silently (see KI-BE-016).

### TC-WIZ-AOA-U01-ARTICLES-OF-ASSOCIATION-PROOF-CLEAN-FILE-ACCEPTED — A clean file is scanned and accepted for Articles of Association Proof
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-AOA-U01-ARTICLES-OF-ASSOCIATION-PROOF-CLEAN-FILE-ACCEPTED.spec.ts`
- Notes: Manual: TC_AOA_U01.

### TC-WIZ-AOA-U02-ARTICLES-OF-ASSOCIATION-PROOF-REQUIRED — Articles of Association Proof is mandatory: without a file the step cannot be completed
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-AOA-U02-ARTICLES-OF-ASSOCIATION-PROOF-REQUIRED.spec.ts`
- Notes: Manual: TC_AOA_U02.

### TC-WIZ-AOA-U03-ARTICLES-OF-ASSOCIATION-PROOF-MALWARE-REJECTED — The EICAR test file is detected and rejected for Articles of Association Proof with a clear message
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-AOA-U03-ARTICLES-OF-ASSOCIATION-PROOF-MALWARE-REJECTED.spec.ts`
- Notes: Manual: TC_AOA_U03.

### TC-WIZ-AOA-U04-ARTICLES-OF-ASSOCIATION-PROOF-UNSUPPORTED-FORMAT-REJECTED — A file in an unsupported format (.exe) is rejected for Articles of Association Proof with a message naming the allowed formats
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-AOA-U04-ARTICLES-OF-ASSOCIATION-PROOF-UNSUPPORTED-FORMAT-REJECTED.spec.ts`
- Notes: Manual: TC_AOA_U04.

### TC-WIZ-AOA-U05-ARTICLES-OF-ASSOCIATION-PROOF-OVERSIZE-REJECTED — A file larger than 1 MB is rejected for Articles of Association Proof with a size message
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-AOA-U05-ARTICLES-OF-ASSOCIATION-PROOF-OVERSIZE-REJECTED.spec.ts`
- Notes: Manual: TC_AOA_U05.

### TC-WIZ-AOA-U06-ARTICLES-OF-ASSOCIATION-PROOF-CORRUPT-FILE-REJECTED — A corrupted file is rejected for Articles of Association Proof with a clear message
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-AOA-U06-ARTICLES-OF-ASSOCIATION-PROOF-CORRUPT-FILE-REJECTED.spec.ts`
- Notes: Manual: TC_AOA_U06.

### TC-WIZ-AOA-U07-ARTICLES-OF-ASSOCIATION-PROOF-REPLACE-FILE-UPDATES-NAME — Choosing a second file for Articles of Association Proof replaces the first and shows the new file name
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-AOA-U07-ARTICLES-OF-ASSOCIATION-PROOF-REPLACE-FILE-UPDATES-NAME.spec.ts`
- Notes: New (UI gap review 2026-10-14). The file box can be used again without clearing it first (scan answered locally).

### TC-WIZ-AOA-U08-ARTICLES-OF-ASSOCIATION-PROOF-CLEAR-FILE-REMOVES-IT-AND-REQUIRES-AGAIN — Clearing the file of Articles of Association Proof with the x icon removes it and the field is mandatory again
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-AOA-U08-ARTICLES-OF-ASSOCIATION-PROOF-CLEAR-FILE-REMOVES-IT-AND-REQUIRES-AGAIN.spec.ts`
- Notes: New (UI gap review 2026-10-14). The x icon next to the file name must really remove the file (scan answered locally).

### TC-WIZ-AS-DESIG-01-VALID-DESIGNATION-ACCEPTED — A valid Designation is accepted with no validation error
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-AS-DESIG-01-VALID-DESIGNATION-ACCEPTED.spec.ts`
- Notes: Manual: TC_AS_DESIG_01.

### TC-WIZ-AS-DESIG-02-EMPTY-DESIGNATION-REJECTED — An empty Designation shows a "required" message and the step cannot be completed
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-AS-DESIG-02-EMPTY-DESIGNATION-REJECTED.spec.ts`
- Notes: Manual: TC_AS_DESIG_02.

### TC-WIZ-AS-DESIG-03-SCRIPT-IN-DESIGNATION-INERT — A script in Designation runs nothing and is never rendered as markup (it is stripped or rejected)
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-AS-DESIG-03-SCRIPT-IN-DESIGNATION-INERT.spec.ts`
- Notes: Manual: TC_AS_DESIG_03.

### TC-WIZ-AS-DESIG-04-DESIGNATION-MAX-LENGTH-ENFORCED — Designation cannot be longer than its limit of 50 characters
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-AS-DESIG-04-DESIGNATION-MAX-LENGTH-ENFORCED.spec.ts`
- Notes: Manual: TC_AS_DESIG_04.

### TC-WIZ-AS-DESIG-05-WHITESPACE-ONLY-DESIGNATION-REJECTED — Designation made of spaces only is treated as empty: a "required" message shows and the step cannot be completed
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-AS-DESIG-05-WHITESPACE-ONLY-DESIGNATION-REJECTED.spec.ts`
- Notes: New (UI gap review 2026-10-14). Spaces are not a value: the box drops them, so the field is empty and mandatory.

### TC-WIZ-AS-DOB-01-VALID-DATE-OF-BIRTH-ACCEPTED — A valid Date of Birth is accepted with no validation error
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-AS-DOB-01-VALID-DATE-OF-BIRTH-ACCEPTED.spec.ts`
- Notes: Manual: TC_AS_DOB_01.

### TC-WIZ-AS-DOB-02-EMPTY-DATE-OF-BIRTH-REJECTED — An empty Date of Birth shows a "required" message and the step cannot be completed
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-AS-DOB-02-EMPTY-DATE-OF-BIRTH-REJECTED.spec.ts`
- Notes: Manual: TC_AS_DOB_02.

### TC-WIZ-AS-DOB-03-FUTURE-DATE-OF-BIRTH-REJECTED — A Date of Birth in the future is rejected with a message and the step cannot be completed
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-AS-DOB-03-FUTURE-DATE-OF-BIRTH-REJECTED.spec.ts`
- Notes: Manual: TC_AS_DOB_03.

### TC-WIZ-AS-DOB-05-IMPLAUSIBLE-OLD-DATE-OF-BIRTH-REJECTED — A Date of Birth in 1880 (a person aged 146) is rejected with a message and the step cannot be completed
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-AS-DOB-05-IMPLAUSIBLE-OLD-DATE-OF-BIRTH-REJECTED.spec.ts`
- Notes: New (UI gap review 2026-10-14). LIVE: the date box has no earliest date and accepts 1880-01-01 (see KI-BE-019).

### TC-WIZ-AS-EMAIL-01-VALID-EMAIL-ACCEPTED — A valid Email is accepted with no validation error
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-AS-EMAIL-01-VALID-EMAIL-ACCEPTED.spec.ts`
- Notes: Manual: TC_AS_EMAIL_01.

### TC-WIZ-AS-EMAIL-02-EMPTY-EMAIL-REJECTED — An empty Email shows a "required" message and the step cannot be completed
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-AS-EMAIL-02-EMPTY-EMAIL-REJECTED.spec.ts`
- Notes: Manual: TC_AS_EMAIL_02.

### TC-WIZ-AS-EMAIL-03-INVALID-EMAIL-REJECTED — An invalid Email (user@ / user.com) is rejected with a message and the step cannot be completed
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-AS-EMAIL-03-INVALID-EMAIL-REJECTED.spec.ts`
- Notes: Manual: TC_AS_EMAIL_03.

### TC-WIZ-AS-EMAIL-04-EMAIL-WITHOUT-DOMAIN-EXTENSION-REJECTED — An Authorized Signatory Email ID without a domain extension (user@x) is rejected with a message and the step cannot be completed
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-AS-EMAIL-04-EMAIL-WITHOUT-DOMAIN-EXTENSION-REJECTED.spec.ts`
- Notes: New (UI gap review 2026-10-14). LIVE: the Admin Email ID rejects "user@x" ("Invalid Email format.") but this box accepts it and the step completes (see KI-BE-018).

### TC-WIZ-AS-EMAIL-05-OVERLONG-EMAIL-REJECTED — An Authorized Signatory Email ID longer than 254 characters is cut or rejected with a message
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-AS-EMAIL-05-OVERLONG-EMAIL-REJECTED.spec.ts`
- Notes: New (UI gap review 2026-10-14). Same rule as the Admin Email ID (the Authorized Signatory box does cut or reject an over-long address).

### TC-WIZ-AS-EMAIL-06-PLUS-ADDRESS-ACCEPTED — An Authorized Signatory Email ID with a plus tag (name+uat@company.com) is accepted and the step completes
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-AS-EMAIL-06-PLUS-ADDRESS-ACCEPTED.spec.ts`
- Notes: New (UI gap review 2026-10-14). A valid but unusual address is not refused.

### TC-WIZ-AS-IDNUM-01-VALID-ID-NUMBER-ACCEPTED — A valid ID Number is accepted with no validation error
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-AS-IDNUM-01-VALID-ID-NUMBER-ACCEPTED.spec.ts`
- Notes: Manual: TC_AS_IDNUM_01.

### TC-WIZ-AS-IDNUM-02-EMPTY-ID-NUMBER-REJECTED — An empty ID Number shows a "required" message and the step cannot be completed
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-AS-IDNUM-02-EMPTY-ID-NUMBER-REJECTED.spec.ts`
- Notes: Manual: TC_AS_IDNUM_02.

### TC-WIZ-AS-IDNUM-03-INVALID-ID-NUMBER-REJECTED — An invalid ID Number (784-abc-###) is rejected with a message and the step cannot be completed
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-AS-IDNUM-03-INVALID-ID-NUMBER-REJECTED.spec.ts`
- Notes: Manual: TC_AS_IDNUM_03.

### TC-WIZ-AS-IDNUM-04-DUPLICATE-ID-NUMBER-REJECTED — A ID Number that is already used is rejected (needs a real save)
- Priority: Medium
- Type: Negative
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/Not Executed/BE-WIZ-AS-IDNUM-04-DUPLICATE-ID-NUMBER-REJECTED.spec.ts`
- Notes: Manual: TC_AS_IDNUM_04. BLOCKED: Blocked: whether a repeated ID Number is refused is decided by the server when the draft is saved. A real save creates a real entity that cannot be deleted from UAT, so this is not tested. (The wizard saves nothing locally.)

### TC-WIZ-AS-IDTYPE-01-VALID-ID-TYPE-ACCEPTED — A valid ID Type is accepted with no validation error
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-AS-IDTYPE-01-VALID-ID-TYPE-ACCEPTED.spec.ts`
- Notes: Manual: TC_AS_IDTYPE_01.

### TC-WIZ-AS-IDTYPE-02-EMPTY-ID-TYPE-REJECTED — An empty ID Type shows a "required" message and the step cannot be completed
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-AS-IDTYPE-02-EMPTY-ID-TYPE-REJECTED.spec.ts`
- Notes: Manual: TC_AS_IDTYPE_02.

### TC-WIZ-AS-IDTYPE-03-ID-TYPE-OPTIONS-COMPLETE — ID Type offers its complete list of options with no duplicates or blanks
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-AS-IDTYPE-03-ID-TYPE-OPTIONS-COMPLETE.spec.ts`
- Notes: Manual: TC_AS_IDTYPE_03.

### TC-WIZ-AS-IDTYPE-04-CHANGING-ID-TYPE-REVALIDATES-ID-NUMBER — A passport number typed first and then switched to ID Type Emirates ID cannot complete the step
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-AS-IDTYPE-04-CHANGING-ID-TYPE-REVALIDATES-ID-NUMBER.spec.ts`
- Notes: New (UI gap review 2026-10-14). A number typed for one ID type must not slip through as another.

### TC-WIZ-AS-NAME-01-VALID-AUTHORIZED-SIGNATORY-NAME-ACCEPTED — A valid Authorized Signatory Name is accepted with no validation error
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-AS-NAME-01-VALID-AUTHORIZED-SIGNATORY-NAME-ACCEPTED.spec.ts`
- Notes: Manual: TC_AS_NAME_01.

### TC-WIZ-AS-NAME-02-EMPTY-AUTHORIZED-SIGNATORY-NAME-REJECTED — An empty Authorized Signatory Name shows a "required" message and the step cannot be completed
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-AS-NAME-02-EMPTY-AUTHORIZED-SIGNATORY-NAME-REJECTED.spec.ts`
- Notes: Manual: TC_AS_NAME_02.

### TC-WIZ-AS-NAME-03-SCRIPT-IN-AUTHORIZED-SIGNATORY-NAME-INERT — A script in Authorized Signatory Name runs nothing and is never rendered as markup (it is stripped or rejected)
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-AS-NAME-03-SCRIPT-IN-AUTHORIZED-SIGNATORY-NAME-INERT.spec.ts`
- Notes: Manual: TC_AS_NAME_03.

### TC-WIZ-AS-NAME-04-AUTHORIZED-SIGNATORY-NAME-MAX-LENGTH-ENFORCED — Authorized Signatory Name cannot be longer than its limit of 50 characters
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-AS-NAME-04-AUTHORIZED-SIGNATORY-NAME-MAX-LENGTH-ENFORCED.spec.ts`
- Notes: Manual: TC_AS_NAME_04.

### TC-WIZ-AS-NAME-05-WHITESPACE-ONLY-AUTHORIZED-SIGNATORY-NAME-REJECTED — Authorized Signatory Name made of spaces only is treated as empty: a "required" message shows and the step cannot be completed
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-AS-NAME-05-WHITESPACE-ONLY-AUTHORIZED-SIGNATORY-NAME-REJECTED.spec.ts`
- Notes: New (UI gap review 2026-10-14). Spaces are not a value: the box drops them, so the field is empty and mandatory.

### TC-WIZ-AS-NAME-06-NAME-WITH-ACCENT-APOSTROPHE-HYPHEN-KEPT — Authorized Signatory Name keeps legitimate characters (José Müller, O'Brien-Smith) as typed, or the box says why it cannot
- Priority: High
- Type: Edge
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-AS-NAME-06-NAME-WITH-ACCENT-APOSTROPHE-HYPHEN-KEPT.spec.ts`
- Notes: New (UI gap review 2026-10-14). A real name is not altered silently. LIVE: same letters are dropped silently (see KI-BE-016).

### TC-WIZ-AS-NAT-01-VALID-NATIONALITY-ACCEPTED — A valid Nationality is accepted with no validation error
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-AS-NAT-01-VALID-NATIONALITY-ACCEPTED.spec.ts`
- Notes: Manual: TC_AS_NAT_01. LIVE: Nationality is a free-text field, not a dropdown.

### TC-WIZ-AS-NAT-02-EMPTY-NATIONALITY-REJECTED — An empty Nationality shows a "required" message and the step cannot be completed
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-AS-NAT-02-EMPTY-NATIONALITY-REJECTED.spec.ts`
- Notes: Manual: TC_AS_NAT_02.

### TC-WIZ-AS-RES-01-VALID-RESIDENCY-ACCEPTED — A valid Residency is accepted with no validation error
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-AS-RES-01-VALID-RESIDENCY-ACCEPTED.spec.ts`
- Notes: Manual: TC_AS_RES_01. LIVE: Residency is a free-text field, not a dropdown.

### TC-WIZ-AS-RES-02-EMPTY-RESIDENCY-REJECTED — An empty Residency shows a "required" message and the step cannot be completed
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-AS-RES-02-EMPTY-RESIDENCY-REJECTED.spec.ts`
- Notes: Manual: TC_AS_RES_02.

### TC-WIZ-AS-UPLOAD-CHK01-NO-ID-COPY-UPLOAD-ON-SIGNATORY — The Authorized Signatory step has no ID Copy upload (so there is nothing to scan)
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-AS-UPLOAD-CHK01-NO-ID-COPY-UPLOAD-ON-SIGNATORY.spec.ts`
- Notes: Manual: TC_AS_UPLOAD_CHK01.

### TC-WIZ-BIZ-ABSENT-01-SUPPLIER-ONLY-BUSINESS-FIELDS-NOT-ON-BUYER-STEP — The Buyer Business Info step has none of the supplier-only fields, so their manual cases do not apply
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-BIZ-ABSENT-01-SUPPLIER-ONLY-BUSINESS-FIELDS-NOT-ON-BUYER-STEP.spec.ts`
- Notes: Covers the manual cases for fields the Buyer wizard does not have: VAT Registration Number, Website Address, Establishment Type, Years in Business, Nature of Business, Annual/Monthly/Average/Maximum/Highest volumes, Outlets and Employees (TC_FF_BIZ_VAT_*, WEB_*, ESTAB_*, YEARS_*, NATURE_*, ANNUAL_*, MONTHVOL_*, AVGVAL_*, MAXDAILY_*, HIGHTXN_*, OUTLETS_*, EMPLOYEES_*).

### TC-WIZ-BIZ-ADDR1-01-VALID-ADDRESS-LINE-1-ACCEPTED — A valid Address Line 1 is accepted with no validation error
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-BIZ-ADDR1-01-VALID-ADDRESS-LINE-1-ACCEPTED.spec.ts`
- Notes: Manual: TC_BIZ_ADDR1_01.

### TC-WIZ-BIZ-ADDR1-02-EMPTY-ADDRESS-LINE-1-REJECTED — An empty Address Line 1 shows a "required" message and the step cannot be completed
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-BIZ-ADDR1-02-EMPTY-ADDRESS-LINE-1-REJECTED.spec.ts`
- Notes: Manual: TC_BIZ_ADDR1_02.

### TC-WIZ-BIZ-ADDR1-03-SCRIPT-IN-ADDRESS-LINE-1-INERT — A script in Address Line 1 runs nothing and is never rendered as markup (it is stripped or rejected)
- Priority: High
- Type: Positive
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-BIZ-ADDR1-03-SCRIPT-IN-ADDRESS-LINE-1-INERT.spec.ts`
- Notes: Manual: TC_BIZ_ADDR1_03.

### TC-WIZ-BIZ-ADDR1-04-ADDRESS-LINE-1-MAX-LENGTH-ENFORCED — Address Line 1 cannot be longer than its limit of 150 characters
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-BIZ-ADDR1-04-ADDRESS-LINE-1-MAX-LENGTH-ENFORCED.spec.ts`
- Notes: Manual: TC_BIZ_ADDR1_04.

### TC-WIZ-BIZ-ADDR1-05-WHITESPACE-ONLY-ADDRESS-LINE-1-REJECTED — Address Line 1 made of spaces only is treated as empty: a "required" message shows and the step cannot be completed
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-BIZ-ADDR1-05-WHITESPACE-ONLY-ADDRESS-LINE-1-REJECTED.spec.ts`
- Notes: New (UI gap review 2026-10-14). KNOWN DEFECT (UAT): spaces only block the step silently: no message is shown under the box (see KI-BE-022). Spaces are not a value: the box drops them, so the field is empty and mandatory.

### TC-WIZ-BIZ-ADDR2-01-VALID-ADDRESS-LINE-2-ACCEPTED — A valid Address Line 2 is accepted with no validation error
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-BIZ-ADDR2-01-VALID-ADDRESS-LINE-2-ACCEPTED.spec.ts`
- Notes: Manual: TC_BIZ_ADDR2_01. LIVE: Address Line 2 is optional (no "*"), so there is no empty case.

### TC-WIZ-BIZ-ADDR2-03-SCRIPT-IN-ADDRESS-LINE-2-INERT — A script in Address Line 2 runs nothing and is never rendered as markup (it is stripped or rejected)
- Priority: High
- Type: Positive
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-BIZ-ADDR2-03-SCRIPT-IN-ADDRESS-LINE-2-INERT.spec.ts`
- Notes: Manual: TC_BIZ_ADDR2_03. LIVE: Address Line 2 is optional (no "*"), so there is no empty case.

### TC-WIZ-BIZ-ADDR2-04-ADDRESS-LINE-2-MAX-LENGTH-ENFORCED — Address Line 2 cannot be longer than its limit of 150 characters
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-BIZ-ADDR2-04-ADDRESS-LINE-2-MAX-LENGTH-ENFORCED.spec.ts`
- Notes: Manual: TC_BIZ_ADDR2_04. LIVE: Address Line 2 is optional (no "*"), so there is no empty case.

### TC-WIZ-BIZ-CITY-01-VALID-CITY-ACCEPTED — A valid City is accepted with no validation error
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-BIZ-CITY-01-VALID-CITY-ACCEPTED.spec.ts`
- Notes: Manual: TC_BIZ_CITY_01.

### TC-WIZ-BIZ-CITY-02-EMPTY-CITY-REJECTED — An empty City shows a "required" message and the step cannot be completed
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-BIZ-CITY-02-EMPTY-CITY-REJECTED.spec.ts`
- Notes: Manual: TC_BIZ_CITY_02.

### TC-WIZ-BIZ-CITY-03-SCRIPT-IN-CITY-INERT — A script in City runs nothing and is never rendered as markup (it is stripped or rejected)
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-BIZ-CITY-03-SCRIPT-IN-CITY-INERT.spec.ts`
- Notes: Manual: TC_BIZ_CITY_03.

### TC-WIZ-BIZ-CITY-04-CITY-MAX-LENGTH-ENFORCED — City cannot be longer than its limit of 100 characters
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-BIZ-CITY-04-CITY-MAX-LENGTH-ENFORCED.spec.ts`
- Notes: Manual: TC_BIZ_CITY_04.

### TC-WIZ-BIZ-CITY-05-WHITESPACE-ONLY-CITY-REJECTED — City made of spaces only is treated as empty: a "required" message shows and the step cannot be completed
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-BIZ-CITY-05-WHITESPACE-ONLY-CITY-REJECTED.spec.ts`
- Notes: New (UI gap review 2026-10-14). Spaces are not a value: the box drops them, so the field is empty and mandatory.

### TC-WIZ-BIZ-COUNTRY-02-COUNTRY-ALWAYS-SELECTED — Country always has a value (United Arab Emirates, read-only), so it can never be left unselected
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-BIZ-COUNTRY-02-COUNTRY-ALWAYS-SELECTED.spec.ts`
- Notes: Manual: TC_BIZ_COUNTRY_02.

### TC-WIZ-BIZ-COUNTRY-03-COUNTRY-IS-A-FIXED-VALUE — Country is a fixed read-only value, not a list, so there are no options to compare
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-BIZ-COUNTRY-03-COUNTRY-IS-A-FIXED-VALUE.spec.ts`
- Notes: Manual: TC_BIZ_COUNTRY_03.

### TC-WIZ-BIZ-LOGO-U01-BUSINESS-LOGO-CLEAN-FILE-ACCEPTED — A clean file is scanned and accepted for Business Logo
- Priority: Low
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-BIZ-LOGO-U01-BUSINESS-LOGO-CLEAN-FILE-ACCEPTED.spec.ts`
- Notes: Manual: TC_BIZ_LOGO_U01. LIVE: Allowed formats: JPG, JPEG, PNG. The field is a click-to-choose box; the file name appears inside it.

### TC-WIZ-BIZ-LOGO-U02-BUSINESS-LOGO-REQUIRED — Business Logo is mandatory: without a file the step cannot be completed
- Priority: Low
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-BIZ-LOGO-U02-BUSINESS-LOGO-REQUIRED.spec.ts`
- Notes: Manual: TC_BIZ_LOGO_U02. LIVE: Allowed formats: JPG, JPEG, PNG. The field is a click-to-choose box; the file name appears inside it.

### TC-WIZ-BIZ-LOGO-U03-BUSINESS-LOGO-MALWARE-REJECTED — The EICAR test file is detected and rejected for Business Logo with a clear message
- Priority: Low
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-BIZ-LOGO-U03-BUSINESS-LOGO-MALWARE-REJECTED.spec.ts`
- Notes: Manual: TC_BIZ_LOGO_U03. LIVE: Allowed formats: JPG, JPEG, PNG. The field is a click-to-choose box; the file name appears inside it.

### TC-WIZ-BIZ-LOGO-U04-BUSINESS-LOGO-UNSUPPORTED-FORMAT-REJECTED — A file in an unsupported format (.exe) is rejected for Business Logo with a message naming the allowed formats
- Priority: Low
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-BIZ-LOGO-U04-BUSINESS-LOGO-UNSUPPORTED-FORMAT-REJECTED.spec.ts`
- Notes: Manual: TC_BIZ_LOGO_U04. LIVE: Allowed formats: JPG, JPEG, PNG. The field is a click-to-choose box; the file name appears inside it.

### TC-WIZ-BIZ-LOGO-U05-BUSINESS-LOGO-OVERSIZE-REJECTED — A file larger than 1 MB is rejected for Business Logo with a size message
- Priority: Low
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-BIZ-LOGO-U05-BUSINESS-LOGO-OVERSIZE-REJECTED.spec.ts`
- Notes: Manual: TC_BIZ_LOGO_U05. LIVE: Allowed formats: JPG, JPEG, PNG. The field is a click-to-choose box; the file name appears inside it.

### TC-WIZ-BIZ-LOGO-U06-BUSINESS-LOGO-CORRUPT-FILE-REJECTED — A corrupted file is rejected for Business Logo with a clear message
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-BIZ-LOGO-U06-BUSINESS-LOGO-CORRUPT-FILE-REJECTED.spec.ts`
- Notes: Manual: TC_BIZ_LOGO_U06. LIVE: Allowed formats: JPG, JPEG, PNG. The field is a click-to-choose box; the file name appears inside it.

### TC-WIZ-BIZ-LOGO-U07-BUSINESS-LOGO-REPLACE-FILE-UPDATES-NAME — Choosing a second file for Business Logo replaces the first and shows the new file name
- Priority: Low
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-BIZ-LOGO-U07-BUSINESS-LOGO-REPLACE-FILE-UPDATES-NAME.spec.ts`
- Notes: New (UI gap review 2026-10-14). The file box can be used again without clearing it first (scan answered locally).

### TC-WIZ-BIZ-LOGO-U08-BUSINESS-LOGO-CLEAR-FILE-REMOVES-IT-AND-REQUIRES-AGAIN — Clearing the file of Business Logo with the x icon removes it and the field is mandatory again
- Priority: Low
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-BIZ-LOGO-U08-BUSINESS-LOGO-CLEAR-FILE-REMOVES-IT-AND-REQUIRES-AGAIN.spec.ts`
- Notes: New (UI gap review 2026-10-14). The x icon next to the file name must really remove the file (scan answered locally).

### TC-WIZ-BIZ-MCC-01-COUNTRY-CODE-OPTIONS-AND-DEFAULT — The mobile country code on Business Info defaults to +971 and offers the supported codes
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-BIZ-MCC-01-COUNTRY-CODE-OPTIONS-AND-DEFAULT.spec.ts`
- Notes: New (live-UI review 2026-10-14). The Mobile Number on Business Info has a country-code list in front of it: +971 (UAE) is preselected and the list has 13 codes.

### TC-WIZ-BIZ-MOBILE-01-VALID-MOBILE-NUMBER-ACCEPTED — A valid Mobile Number is accepted with no validation error
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-BIZ-MOBILE-01-VALID-MOBILE-NUMBER-ACCEPTED.spec.ts`
- Notes: Manual: TC_BIZ_MOBILE_01. LIVE: The number has nine digits; the country code is a separate list (+971 by default).

### TC-WIZ-BIZ-MOBILE-02-EMPTY-MOBILE-NUMBER-REJECTED — An empty Mobile Number shows a "required" message and the step cannot be completed
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-BIZ-MOBILE-02-EMPTY-MOBILE-NUMBER-REJECTED.spec.ts`
- Notes: Manual: TC_BIZ_MOBILE_02.

### TC-WIZ-BIZ-MOBILE-03-INVALID-MOBILE-NUMBER-REJECTED — An invalid Mobile Number (123 / 37845abc4) is rejected with a message and the step cannot be completed
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-BIZ-MOBILE-03-INVALID-MOBILE-NUMBER-REJECTED.spec.ts`
- Notes: Manual: TC_BIZ_MOBILE_03.

### TC-WIZ-BIZ-MOBILE-04-EIGHT-DIGITS-REJECTED-NINE-ACCEPTED — A Mobile Number of 8 digits is rejected and one of 9 digits is accepted (the box takes at most 9)
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-BIZ-MOBILE-04-EIGHT-DIGITS-REJECTED-NINE-ACCEPTED.spec.ts`
- Notes: New (UI gap review 2026-10-14). Boundary of the UAE number length (+971 selected).

### TC-WIZ-BIZ-NAME-01-VALID-BUSINESS-NAME-ACCEPTED — A valid Business Name is accepted with no validation error
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-BIZ-NAME-01-VALID-BUSINESS-NAME-ACCEPTED.spec.ts`
- Notes: Manual: TC_BIZ_NAME_01. LIVE: Live label is "Business Name" (the manual says "Organisation Name"); it is pre-filled from the Add New Entity pop-up.

### TC-WIZ-BIZ-NAME-02-EMPTY-BUSINESS-NAME-REJECTED — An empty Business Name shows a "required" message and the step cannot be completed
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-BIZ-NAME-02-EMPTY-BUSINESS-NAME-REJECTED.spec.ts`
- Notes: Manual: TC_BIZ_NAME_02. LIVE: Live label is "Business Name" (the manual says "Organisation Name"); it is pre-filled from the Add New Entity pop-up.

### TC-WIZ-BIZ-NAME-03-SCRIPT-IN-BUSINESS-NAME-INERT — A script in Business Name runs nothing and is never rendered as markup (it is stripped or rejected)
- Priority: High
- Type: Positive
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-BIZ-NAME-03-SCRIPT-IN-BUSINESS-NAME-INERT.spec.ts`
- Notes: Manual: TC_BIZ_NAME_03. LIVE: Live label is "Business Name" (the manual says "Organisation Name"); it is pre-filled from the Add New Entity pop-up.

### TC-WIZ-BIZ-NAME-04-BUSINESS-NAME-MAX-LENGTH-ENFORCED — Business Name cannot be longer than its limit of 100 characters
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-BIZ-NAME-04-BUSINESS-NAME-MAX-LENGTH-ENFORCED.spec.ts`
- Notes: Manual: TC_BIZ_NAME_04. LIVE: Live label is "Business Name" (the manual says "Organisation Name"); it is pre-filled from the Add New Entity pop-up.

### TC-WIZ-BIZ-NAME-05-WHITESPACE-ONLY-BUSINESS-NAME-REJECTED — Business Name made of spaces only is treated as empty: a "required" message shows and the step cannot be completed
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-BIZ-NAME-05-WHITESPACE-ONLY-BUSINESS-NAME-REJECTED.spec.ts`
- Notes: New (UI gap review 2026-10-14). KNOWN DEFECT (UAT): spaces only block the step silently: no message is shown under the box (see KI-BE-022). Spaces are not a value: the box drops them, so the field is empty and mandatory.

### TC-WIZ-BIZ-TRADE-01-VALID-COMMERCIAL-LICENSE-NUMBER-ACCEPTED — A valid Commercial License Number is accepted with no validation error
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-BIZ-TRADE-01-VALID-COMMERCIAL-LICENSE-NUMBER-ACCEPTED.spec.ts`
- Notes: Manual: TC_BIZ_TRADE_01. LIVE: Live label is "Commercial License Number" (the manual says "Trade/RE Reference Number").

### TC-WIZ-BIZ-TRADE-02-EMPTY-COMMERCIAL-LICENSE-NUMBER-REJECTED — An empty Commercial License Number shows a "required" message and the step cannot be completed
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-BIZ-TRADE-02-EMPTY-COMMERCIAL-LICENSE-NUMBER-REJECTED.spec.ts`
- Notes: Manual: TC_BIZ_TRADE_02. LIVE: Live label is "Commercial License Number" (the manual says "Trade/RE Reference Number").

### TC-WIZ-BIZ-TRADE-03-INVALID-COMMERCIAL-LICENSE-NUMBER-REJECTED — An invalid Commercial License Number (RE@#$123) is rejected with a message and the step cannot be completed
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-BIZ-TRADE-03-INVALID-COMMERCIAL-LICENSE-NUMBER-REJECTED.spec.ts`
- Notes: Manual: TC_BIZ_TRADE_03. LIVE: Live label is "Commercial License Number" (the manual says "Trade/RE Reference Number").

### TC-WIZ-BIZ-TRADE-04-DUPLICATE-COMMERCIAL-LICENSE-NUMBER-REJECTED — A Commercial License Number that is already used is rejected (needs a real save)
- Priority: Medium
- Type: Negative
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/Not Executed/BE-WIZ-BIZ-TRADE-04-DUPLICATE-COMMERCIAL-LICENSE-NUMBER-REJECTED.spec.ts`
- Notes: Manual: TC_BIZ_TRADE_04. BLOCKED: Blocked: whether a repeated Commercial License Number is refused is decided by the server when the draft is saved. A real save creates a real entity that cannot be deleted from UAT, so this is not tested. (The wizard saves nothing locally.)

### TC-WIZ-BIZ-TRADE-05-WHITESPACE-ONLY-COMMERCIAL-LICENSE-NUMBER-REJECTED — Commercial License Number made of spaces only is treated as empty: a "required" message shows and the step cannot be completed
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-BIZ-TRADE-05-WHITESPACE-ONLY-COMMERCIAL-LICENSE-NUMBER-REJECTED.spec.ts`
- Notes: New (UI gap review 2026-10-14). Spaces are not a value: the box drops them, so the field is empty and mandatory.

### TC-WIZ-BIZ-TRN-01-VALID-TRN-ACCEPTED — A valid TRN is accepted with no validation error
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-BIZ-TRN-01-VALID-TRN-ACCEPTED.spec.ts`
- Notes: Manual: TC_BIZ_TRN_01. LIVE: Live label is "Tax Registration Number (TRN)"; the message reads "TRN is required.".

### TC-WIZ-BIZ-TRN-02-EMPTY-TRN-REJECTED — An empty TRN shows a "required" message and the step cannot be completed
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-BIZ-TRN-02-EMPTY-TRN-REJECTED.spec.ts`
- Notes: Manual: TC_BIZ_TRN_02. LIVE: Live label is "Tax Registration Number (TRN)"; the message reads "TRN is required.".

### TC-WIZ-BIZ-TRN-03-INVALID-TRN-REJECTED — An invalid TRN (REH939) is rejected with a message and the step cannot be completed
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-BIZ-TRN-03-INVALID-TRN-REJECTED.spec.ts`
- Notes: Manual: TC_BIZ_TRN_03. LIVE: Live label is "Tax Registration Number (TRN)"; the message reads "TRN is required.".

### TC-WIZ-BIZ-TRN-04-DUPLICATE-TRN-REJECTED — A TRN that is already used is rejected (needs a real save)
- Priority: Medium
- Type: Negative
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/Not Executed/BE-WIZ-BIZ-TRN-04-DUPLICATE-TRN-REJECTED.spec.ts`
- Notes: Manual: TC_BIZ_TRN_04. BLOCKED: Blocked: whether a repeated TRN is refused is decided by the server when the draft is saved. A real save creates a real entity that cannot be deleted from UAT, so this is not tested. (The wizard saves nothing locally.)

### TC-WIZ-BIZ-TRN-05-WHITESPACE-ONLY-TRN-REJECTED — TRN made of spaces only is treated as empty: a "required" message shows and the step cannot be completed
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-BIZ-TRN-05-WHITESPACE-ONLY-TRN-REJECTED.spec.ts`
- Notes: New (UI gap review 2026-10-14). Spaces are not a value: the box drops them, so the field is empty and mandatory.

### TC-WIZ-BIZ-ZIP-01-VALID-ZIP-CODE-ACCEPTED — A valid ZIP Code is accepted with no validation error
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-BIZ-ZIP-01-VALID-ZIP-CODE-ACCEPTED.spec.ts`
- Notes: Manual: TC_BIZ_ZIP_01. LIVE: The field holds at most 10 characters.

### TC-WIZ-BIZ-ZIP-02-EMPTY-ZIP-CODE-REJECTED — An empty ZIP Code shows a "required" message and the step cannot be completed
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-BIZ-ZIP-02-EMPTY-ZIP-CODE-REJECTED.spec.ts`
- Notes: Manual: TC_BIZ_ZIP_02. LIVE: The field holds at most 10 characters.

### TC-WIZ-BIZ-ZIP-03-INVALID-ZIP-CODE-REJECTED — An invalid ZIP Code (AB!!) is rejected with a message and the step cannot be completed
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-BIZ-ZIP-03-INVALID-ZIP-CODE-REJECTED.spec.ts`
- Notes: Manual: TC_BIZ_ZIP_03. LIVE: The field holds at most 10 characters.

### TC-WIZ-BIZ-ZIP-04-DUPLICATE-ZIP-CODE-REJECTED — A ZIP Code that is already used is rejected (needs a real save)
- Priority: Medium
- Type: Negative
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/Not Executed/BE-WIZ-BIZ-ZIP-04-DUPLICATE-ZIP-CODE-REJECTED.spec.ts`
- Notes: Manual: TC_BIZ_ZIP_04. BLOCKED: Blocked: whether a repeated ZIP Code is refused is decided by the server when the draft is saved. A real save creates a real entity that cannot be deleted from UAT, so this is not tested. (The wizard saves nothing locally.)

### TC-WIZ-BIZ-ZIP-05-WHITESPACE-ONLY-ZIP-CODE-REJECTED — ZIP Code made of spaces only is treated as empty: a "required" message shows and the step cannot be completed
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-BIZ-ZIP-05-WHITESPACE-ONLY-ZIP-CODE-REJECTED.spec.ts`
- Notes: New (UI gap review 2026-10-14). Spaces are not a value: the box drops them, so the field is empty and mandatory.

### TC-WIZ-BIZ-ZIP-06-ZIP-CODE-LETTERS-AND-DIGITS-ACCEPTED-AT-MOST-10-CHARACTERS — A ZIP Code with letters and digits (AB12) is accepted and anything longer than 10 characters is cut at 10
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-BIZ-ZIP-06-ZIP-CODE-LETTERS-AND-DIGITS-ACCEPTED-AT-MOST-10-CHARACTERS.spec.ts`
- Notes: New (UI gap review 2026-10-14). Boundary of the ZIP / Area code box (maxlength 10).

### TC-WIZ-CLIC-U01-COMMERCIAL-LICENSE-PROOF-CLEAN-FILE-ACCEPTED — A clean file is scanned and accepted for Commercial License Proof
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-CLIC-U01-COMMERCIAL-LICENSE-PROOF-CLEAN-FILE-ACCEPTED.spec.ts`
- Notes: Manual: TC_CLIC_U01.

### TC-WIZ-CLIC-U02-COMMERCIAL-LICENSE-PROOF-REQUIRED — Commercial License Proof is mandatory: without a file the step cannot be completed
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-CLIC-U02-COMMERCIAL-LICENSE-PROOF-REQUIRED.spec.ts`
- Notes: Manual: TC_CLIC_U02.

### TC-WIZ-CLIC-U03-COMMERCIAL-LICENSE-PROOF-MALWARE-REJECTED — The EICAR test file is detected and rejected for Commercial License Proof with a clear message
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-CLIC-U03-COMMERCIAL-LICENSE-PROOF-MALWARE-REJECTED.spec.ts`
- Notes: Manual: TC_CLIC_U03.

### TC-WIZ-CLIC-U04-COMMERCIAL-LICENSE-PROOF-UNSUPPORTED-FORMAT-REJECTED — A file in an unsupported format (.exe) is rejected for Commercial License Proof with a message naming the allowed formats
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-CLIC-U04-COMMERCIAL-LICENSE-PROOF-UNSUPPORTED-FORMAT-REJECTED.spec.ts`
- Notes: Manual: TC_CLIC_U04.

### TC-WIZ-CLIC-U05-COMMERCIAL-LICENSE-PROOF-OVERSIZE-REJECTED — A file larger than 1 MB is rejected for Commercial License Proof with a size message
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-CLIC-U05-COMMERCIAL-LICENSE-PROOF-OVERSIZE-REJECTED.spec.ts`
- Notes: Manual: TC_CLIC_U05.

### TC-WIZ-CLIC-U06-COMMERCIAL-LICENSE-PROOF-CORRUPT-FILE-REJECTED — A corrupted file is rejected for Commercial License Proof with a clear message
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-CLIC-U06-COMMERCIAL-LICENSE-PROOF-CORRUPT-FILE-REJECTED.spec.ts`
- Notes: Manual: TC_CLIC_U06.

### TC-WIZ-CLIC-U07-COMMERCIAL-LICENSE-PROOF-REPLACE-FILE-UPDATES-NAME — Choosing a second file for Commercial License Proof replaces the first and shows the new file name
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-CLIC-U07-COMMERCIAL-LICENSE-PROOF-REPLACE-FILE-UPDATES-NAME.spec.ts`
- Notes: New (UI gap review 2026-10-14). The file box can be used again without clearing it first (scan answered locally).

### TC-WIZ-CLIC-U08-COMMERCIAL-LICENSE-PROOF-CLEAR-FILE-REMOVES-IT-AND-REQUIRES-AGAIN — Clearing the file of Commercial License Proof with the x icon removes it and the field is mandatory again
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-CLIC-U08-COMMERCIAL-LICENSE-PROOF-CLEAR-FILE-REMOVES-IT-AND-REQUIRES-AGAIN.spec.ts`
- Notes: New (UI gap review 2026-10-14). The x icon next to the file name must really remove the file (scan answered locally).

### TC-WIZ-COMP-01-COMPLETE-DECLARATIONS-PROCEED — Answering all compliance declarations lets the user proceed to Review & Submit
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-COMP-01-COMPLETE-DECLARATIONS-PROCEED.spec.ts`
- Notes: Manual: TC_COMP_01.

### TC-WIZ-COMP-02-INCOMPLETE-DECLARATIONS-BLOCKED — With the compliance declarations unanswered the step cannot be completed and a message says why
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-COMP-02-INCOMPLETE-DECLARATIONS-BLOCKED.spec.ts`
- Notes: Manual: TC_COMP_02.

### TC-WIZ-COMP-03-STEPPER-ICON-COMPLETED — The Compliance step shows a completed indicator in the stepper once its declarations are answered
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-COMP-03-STEPPER-ICON-COMPLETED.spec.ts`
- Notes: Manual: TC_COMP_03.

### TC-WIZ-COMP-04-YES-TO-PEP-SHOWS-REJECTION-WARNING — Answering Yes to the PEP question shows the "Application Will Be Rejected" warning
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-COMP-04-YES-TO-PEP-SHOWS-REJECTION-WARNING.spec.ts`
- Notes: New (live-UI review 2026-10-14). Answering "Yes" to the PEP question opens the warning "Application Will Be Rejected" (a Yes to a PEP or Sanctions question rejects the application outright).

### TC-WIZ-COMP-05-YES-TO-SANCTIONS-A-SHOWS-REJECTION-WARNING — Answering Yes to Sanctions question A shows the "Application Will Be Rejected" warning
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-COMP-05-YES-TO-SANCTIONS-A-SHOWS-REJECTION-WARNING.spec.ts`
- Notes: New (live-UI review 2026-10-14). Answering "Yes" to Sanctions question A opens the warning "Application Will Be Rejected" (a Yes to a PEP or Sanctions question rejects the application outright).

### TC-WIZ-COMP-06-YES-TO-SANCTIONS-B-SHOWS-REJECTION-WARNING — Answering Yes to Sanctions question B shows the "Application Will Be Rejected" warning
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-COMP-06-YES-TO-SANCTIONS-B-SHOWS-REJECTION-WARNING.spec.ts`
- Notes: New (live-UI review 2026-10-14). Answering "Yes" to Sanctions question B opens the warning "Application Will Be Rejected" (a Yes to a PEP or Sanctions question rejects the application outright).

### TC-WIZ-COMP-07-UNANSWERED-PEP-BLOCKS-STEP — Leaving the PEP question unanswered blocks the step even when the other two are answered
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-COMP-07-UNANSWERED-PEP-BLOCKS-STEP.spec.ts`
- Notes: New (live-UI review 2026-10-14). Each of the three compliance questions is required on its own: with the PEP question unanswered and the other two answered No, the step cannot be completed.

### TC-WIZ-COMP-08-UNANSWERED-SANCTIONS-A-BLOCKS-STEP — Leaving Sanctions question A unanswered blocks the step even when the other two are answered
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-COMP-08-UNANSWERED-SANCTIONS-A-BLOCKS-STEP.spec.ts`
- Notes: New (live-UI review 2026-10-14). Each of the three compliance questions is required on its own: with Sanctions question A unanswered and the other two answered No, the step cannot be completed.

### TC-WIZ-COMP-09-UNANSWERED-SANCTIONS-B-BLOCKS-STEP — Leaving Sanctions question B unanswered blocks the step even when the other two are answered
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-COMP-09-UNANSWERED-SANCTIONS-B-BLOCKS-STEP.spec.ts`
- Notes: New (live-UI review 2026-10-14). Each of the three compliance questions is required on its own: with Sanctions question B unanswered and the other two answered No, the step cannot be completed.

### TC-WIZ-DRAFT-01-DRAFT-AND-RESUME-01-BLOCKED — Complete three steps, log out and resume at the next incomplete step with the data intact
- Priority: Medium
- Type: Negative
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/Not Executed/BE-WIZ-DRAFT-01-DRAFT-AND-RESUME-01-BLOCKED.spec.ts`
- Notes: Manual: TC_DRAFT_01. BLOCKED: Saving a draft means a real draft entity is created on the server (it cannot be deleted from UAT), and resuming needs a second login or a long wait. The wizard saves nothing locally, so this cannot be tested without creating data.

### TC-WIZ-DRAFT-02-DRAFT-AND-RESUME-02-BLOCKED — A partially filled step behaves consistently on resume
- Priority: Medium
- Type: Negative
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/Not Executed/BE-WIZ-DRAFT-02-DRAFT-AND-RESUME-02-BLOCKED.spec.ts`
- Notes: Manual: TC_DRAFT_02. BLOCKED: Saving a draft means a real draft entity is created on the server (it cannot be deleted from UAT), and resuming needs a second login or a long wait. The wizard saves nothing locally, so this cannot be tested without creating data.

### TC-WIZ-DRAFT-03-DRAFT-AND-RESUME-03-BLOCKED — Uploaded files are still attached after resuming in a new session
- Priority: Medium
- Type: Negative
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/Not Executed/BE-WIZ-DRAFT-03-DRAFT-AND-RESUME-03-BLOCKED.spec.ts`
- Notes: Manual: TC_DRAFT_03. BLOCKED: Saving a draft means a real draft entity is created on the server (it cannot be deleted from UAT), and resuming needs a second login or a long wait. The wizard saves nothing locally, so this cannot be tested without creating data.

### TC-WIZ-DRAFT-04-DRAFT-AND-RESUME-04-BLOCKED — Resuming does not duplicate stakeholders or bank accounts
- Priority: Medium
- Type: Negative
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/Not Executed/BE-WIZ-DRAFT-04-DRAFT-AND-RESUME-04-BLOCKED.spec.ts`
- Notes: Manual: TC_DRAFT_04. BLOCKED: Saving a draft means a real draft entity is created on the server (it cannot be deleted from UAT), and resuming needs a second login or a long wait. The wizard saves nothing locally, so this cannot be tested without creating data.

### TC-WIZ-DRAFT-05-DRAFT-AND-RESUME-05-BLOCKED — Another user logging in never sees this user's draft
- Priority: Medium
- Type: Negative
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/Not Executed/BE-WIZ-DRAFT-05-DRAFT-AND-RESUME-05-BLOCKED.spec.ts`
- Notes: Manual: TC_DRAFT_05. BLOCKED: Saving a draft means a real draft entity is created on the server (it cannot be deleted from UAT), and resuming needs a second login or a long wait. The wizard saves nothing locally, so this cannot be tested without creating data.

### TC-WIZ-DRAFT-06-DRAFT-AND-RESUME-06-BLOCKED — The draft resumes at the right step after a long period of inactivity
- Priority: Medium
- Type: Negative
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/Not Executed/BE-WIZ-DRAFT-06-DRAFT-AND-RESUME-06-BLOCKED.spec.ts`
- Notes: Manual: TC_DRAFT_06. BLOCKED: Saving a draft means a real draft entity is created on the server (it cannot be deleted from UAT), and resuming needs a second login or a long wait. The wizard saves nothing locally, so this cannot be tested without creating data.

### TC-WIZ-DRAFT-07-DRAFT-AND-RESUME-07-BLOCKED — A browser refresh in the middle of a step keeps the steps already saved
- Priority: Medium
- Type: Negative
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/Not Executed/BE-WIZ-DRAFT-07-DRAFT-AND-RESUME-07-BLOCKED.spec.ts`
- Notes: Manual: TC_DRAFT_07. BLOCKED: Saving a draft means a real draft entity is created on the server (it cannot be deleted from UAT), and resuming needs a second login or a long wait. The wizard saves nothing locally, so this cannot be tested without creating data.

### TC-WIZ-DRAFT-08-DRAFT-AND-RESUME-08-BLOCKED — Resuming lands on the next incomplete step wherever the user stopped
- Priority: Medium
- Type: Negative
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/Not Executed/BE-WIZ-DRAFT-08-DRAFT-AND-RESUME-08-BLOCKED.spec.ts`
- Notes: Manual: TC_DRAFT_08. BLOCKED: Saving a draft means a real draft entity is created on the server (it cannot be deleted from UAT), and resuming needs a second login or a long wait. The wizard saves nothing locally, so this cannot be tested without creating data.

### TC-WIZ-NAV-01-SIGNED-OUT-WIZARD-REDIRECTS-TO-LOGIN — Opening the onboarding wizard address without being signed in goes to the login page
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-NAV-01-SIGNED-OUT-WIZARD-REDIRECTS-TO-LOGIN.spec.ts`
- Notes: New (live-UI review 2026-10-14). The onboarding wizard (identity documents, bank accounts) is not reachable without a session: the login page opens instead.

### TC-WIZ-NAV-02-WIZARD-FITS-MOBILE-SCREEN — On a phone-sized screen the onboarding wizard has no sideways scroll and its Business Info step is usable
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-NAV-02-WIZARD-FITS-MOBILE-SCREEN.spec.ts`
- Notes: New (live-UI review 2026-10-14). At a phone width (390 x 844) the wizard has no sideways scroll and its first step can be reached and filled.

### TC-WIZ-NAV-03-REFRESH-KEEPS-POPUP-DRAFT-VALUES — Refreshing the onboarding wizard keeps the Business Name, Address Line 1 and City from the Add New Entity pop-up
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-NAV-03-REFRESH-KEEPS-POPUP-DRAFT-VALUES.spec.ts`
- Notes: New (live-UI review 2026-10-14). The Business Name, Address and City typed in the Add New Entity pop-up are kept in the browser session, so a refresh of the wizard does not lose them.

### TC-WIZ-PAY-INJ01-CSV-FORMULA-INJECTION-BLOCKED — A CSV formula/command injection payload is sanitised or rejected with a warning
- Priority: Medium
- Type: Negative
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/Not Executed/BE-WIZ-PAY-INJ01-CSV-FORMULA-INJECTION-BLOCKED.spec.ts`
- Notes: Manual: TC_INVTEMP_INJ01. BLOCKED: Whether a CSV formula or command payload is sanitised happens on the server when the file is stored. The screen cannot show it, and storing a file needs a real draft save (a real entity). Not testable without creating data.

### TC-WIZ-PAY-U01-PAYMENT-FILE-TEMPLATE-CLEAN-FILE-ACCEPTED — A clean file is scanned and accepted for Payment File Template (CSV)
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-PAY-U01-PAYMENT-FILE-TEMPLATE-CLEAN-FILE-ACCEPTED.spec.ts`
- Notes: Manual: TC_INV_CSV_TEMPLATE_U01. LIVE: Allowed format: CSV only.

### TC-WIZ-PAY-U03-PAYMENT-FILE-TEMPLATE-MALWARE-REJECTED — The EICAR test file is detected and rejected for Payment File Template (CSV) with a clear message
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-PAY-U03-PAYMENT-FILE-TEMPLATE-MALWARE-REJECTED.spec.ts`
- Notes: Manual: TC_INV_CSV_TEMPLATE_U03. LIVE: Allowed format: CSV only.

### TC-WIZ-PAY-U04-PAYMENT-FILE-TEMPLATE-UNSUPPORTED-FORMAT-REJECTED — A file in an unsupported format (.exe) is rejected for Payment File Template (CSV) with a message naming the allowed formats
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-PAY-U04-PAYMENT-FILE-TEMPLATE-UNSUPPORTED-FORMAT-REJECTED.spec.ts`
- Notes: Manual: TC_INV_CSV_TEMPLATE_U04. LIVE: Allowed format: CSV only.

### TC-WIZ-PAY-U05-PAYMENT-FILE-TEMPLATE-OVERSIZE-REJECTED — A file larger than 1 MB is rejected for Payment File Template (CSV) with a size message
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-PAY-U05-PAYMENT-FILE-TEMPLATE-OVERSIZE-REJECTED.spec.ts`
- Notes: Manual: TC_INV_CSV_TEMPLATE_U05. LIVE: Allowed format: CSV only.

### TC-WIZ-PAY-U06-PAYMENT-FILE-TEMPLATE-CORRUPT-FILE-REJECTED — A corrupted file is rejected for Payment File Template (CSV) with a clear message
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-PAY-U06-PAYMENT-FILE-TEMPLATE-CORRUPT-FILE-REJECTED.spec.ts`
- Notes: Manual: TC_INV_CSV_TEMPLATE_U06. LIVE: Allowed format: CSV only.

### TC-WIZ-PAY-U07-PAYMENT-FILE-TEMPLATE-REPLACE-FILE-UPDATES-NAME — Choosing a second file for Payment File Template (CSV) replaces the first and shows the new file name
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-PAY-U07-PAYMENT-FILE-TEMPLATE-REPLACE-FILE-UPDATES-NAME.spec.ts`
- Notes: New (UI gap review 2026-10-14). The file box can be used again without clearing it first (scan answered locally).

### TC-WIZ-PAY-U08-PAYMENT-FILE-TEMPLATE-CLEAR-FILE-REMOVES-IT-AND-REQUIRES-AGAIN — Clearing the file of Payment File Template (CSV) with the x icon removes it and the field is mandatory again
- Priority: High
- Type: Positive
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-PAY-U08-PAYMENT-FILE-TEMPLATE-CLEAR-FILE-REMOVES-IT-AND-REQUIRES-AGAIN.spec.ts`
- Notes: New (UI gap review 2026-10-14). The x icon next to the file name must really remove the file (scan answered locally).

### TC-WIZ-PAY-U09-PDF-FILE-REJECTED — A PDF file chosen for the Payment File Template (CSV) is refused with "Only CSV allowed" and is not attached
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-PAY-U09-PDF-FILE-REJECTED.spec.ts`
- Notes: New (UI gap review 2026-10-14). Each template slot accepts only its own format.

### TC-WIZ-REVIEW-01-REVIEW-SHOWS-ALL-DATA — The Review & Submit page shows the data entered in every step
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-REVIEW-01-REVIEW-SHOWS-ALL-DATA.spec.ts`
- Notes: Manual: TC_REVIEW_01.

### TC-WIZ-REVIEW-02-EDIT-LINKS-OPEN-RIGHT-STEP — Each Edit link on the Review page opens its own step
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-REVIEW-02-EDIT-LINKS-OPEN-RIGHT-STEP.spec.ts`
- Notes: Manual: TC_REVIEW_02.

### TC-WIZ-REVIEW-03-EDITED-VALUE-UPDATES-REVIEW — A value edited from the Review page shows updated on the Review page again
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-REVIEW-03-EDITED-VALUE-UPDATES-REVIEW.spec.ts`
- Notes: Manual: TC_REVIEW_03. LIVE (Buyer): there is no Bank Account step, so the value edited from Review is the City of the Business Info step.

### TC-WIZ-REVIEW-04-INCOMPLETE-STEP-BLOCKS-SUBMIT — An incomplete mandatory step cannot be passed on the way back to submitting
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-REVIEW-04-INCOMPLETE-STEP-BLOCKS-SUBMIT.spec.ts`
- Notes: Manual: TC_REVIEW_04.

### TC-WIZ-REVIEW-05-FINAL-SUBMIT-BLOCKED — A complete onboarding submits successfully and shows a confirmation
- Priority: Medium
- Type: Negative
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/Not Executed/BE-WIZ-REVIEW-05-FINAL-SUBMIT-BLOCKED.spec.ts`
- Notes: Manual: TC_REVIEW_05. BLOCKED: A successful final submit creates a real entity and sends it to back-office verification. Entities cannot be deleted from UAT, so the final submit is never pressed against the server. (The review page itself is covered by TC_REVIEW_01..04.)

### TC-WIZ-REVIEW-06-DOCUMENT-DOWNLOAD-BUTTONS-WORK — Every download button on Review & Submit downloads or opens its document
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-REVIEW-06-DOCUMENT-DOWNLOAD-BUTTONS-WORK.spec.ts`
- Notes: New (live-UI review 2026-10-14). Every download button on Review & Submit (logo, licence, articles, ID copy, bank letter, admin ID copy, invoice templates) gives the user the file: a download or a new tab with the file.

### TC-WIZ-REVIEW-06-REVIEW-HAS-NO-BANK-SECTION — The Review and Submit page of a Buyer shows no bank account section or bank values
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-REVIEW-06-REVIEW-HAS-NO-BANK-SECTION.spec.ts`
- Notes: Covers TC_REVIEW bank checks for the Buyer wizard: the Review page has no bank section.

### TC-WIZ-SAVE-01-SERVER-ERROR-SHOWS-MESSAGE-AND-KEEPS-DATA — When the server fails (HTTP 500) on Save and Proceed a message is shown, the user stays on Business Info and nothing typed is lost
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-SAVE-01-SERVER-ERROR-SHOWS-MESSAGE-AND-KEEPS-DATA.spec.ts`
- Notes: New (UI gap review 2026-10-14). The server answer is simulated locally; nothing is created.

### TC-WIZ-SAVE-02-SERVER-REJECTION-MESSAGE-SHOWN — When the server refuses the save with a reason (a repeated Commercial License Number) the reason is shown and the step is not completed
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-SAVE-02-SERVER-REJECTION-MESSAGE-SHOWN.spec.ts`
- Notes: New (UI gap review 2026-10-14). Covers the screen side of the "duplicate" cases that cannot be tested with a real save. The server answer is simulated locally.

### TC-WIZ-SAVE-03-NETWORK-FAILURE-SHOWS-A-MESSAGE — When the connection fails on Save and Proceed the user is told so and nothing typed is lost
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-SAVE-03-NETWORK-FAILURE-SHOWS-A-MESSAGE.spec.ts`
- Notes: New (UI gap review 2026-10-14). LIVE: a message box opens with only an OK button and no text (see KI-BE-020). The failure is simulated locally.

### TC-WIZ-SAVE-04-EXPIRED-SESSION-SENDS-USER-TO-LOGIN — When the session has expired (HTTP 401) on Save and Proceed the user is taken to the login page
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-SAVE-04-EXPIRED-SESSION-SENDS-USER-TO-LOGIN.spec.ts`
- Notes: New (UI gap review 2026-10-14). The 401 is simulated locally; the real session is untouched.

### TC-WIZ-SAVE-05-DOUBLE-CLICK-SAVES-ONCE — Double-clicking Save and Proceed sends one save, not two
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-SAVE-05-DOUBLE-CLICK-SAVES-ONCE.spec.ts`
- Notes: New (UI gap review 2026-10-14). The save is answered locally and counted.

### TC-WIZ-SH-ADD01-MULTIPLE-STAKEHOLDERS-LISTED — Two stakeholders (60% and 40%) are added and both are listed with all their details
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-SH-ADD01-MULTIPLE-STAKEHOLDERS-LISTED.spec.ts`
- Notes: Manual: TC_SH_ADD01.

### TC-WIZ-SH-ADD02-STAKEHOLDER-EDIT-AND-REMOVE — An added stakeholder can be edited and removed and the table follows
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-SH-ADD02-STAKEHOLDER-EDIT-AND-REMOVE.spec.ts`
- Notes: Manual: TC_SH_ADD02.

### TC-WIZ-SH-DOB-01-VALID-DATE-OF-BIRTH-ACCEPTED — A valid Date of Birth is accepted with no validation error
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-SH-DOB-01-VALID-DATE-OF-BIRTH-ACCEPTED.spec.ts`
- Notes: Manual: TC_SH_DOB_01. LIVE: A date picker (the field turns into a date input on focus); values are typed as yyyy-mm-dd. The picker already refuses dates after today (max attribute).

### TC-WIZ-SH-DOB-02-EMPTY-DATE-OF-BIRTH-REJECTED — An empty Date of Birth shows a "required" message and the step cannot be completed
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-SH-DOB-02-EMPTY-DATE-OF-BIRTH-REJECTED.spec.ts`
- Notes: Manual: TC_SH_DOB_02.

### TC-WIZ-SH-DOB-03-FUTURE-DATE-OF-BIRTH-REJECTED — A Date of Birth in the future is rejected with a message and the step cannot be completed
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-SH-DOB-03-FUTURE-DATE-OF-BIRTH-REJECTED.spec.ts`
- Notes: Manual: TC_SH_DOB_03.

### TC-WIZ-SH-DOB-05-IMPLAUSIBLE-OLD-DATE-OF-BIRTH-REJECTED — A stakeholder Date of Birth in 1880 (a person aged 146) is rejected with a message and no stakeholder is added
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-SH-DOB-05-IMPLAUSIBLE-OLD-DATE-OF-BIRTH-REJECTED.spec.ts`
- Notes: New (UI gap review 2026-10-14). LIVE: the date box has no earliest date (see KI-BE-019).

### TC-WIZ-SH-IDCOPY-U01-STAKEHOLDER-ID-COPY-CLEAN-FILE-ACCEPTED — A clean file is scanned and accepted for Stakeholder ID Copy
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-SH-IDCOPY-U01-STAKEHOLDER-ID-COPY-CLEAN-FILE-ACCEPTED.spec.ts`
- Notes: Manual: TC_SH_IDCOPY_U01. LIVE: Allowed formats on the live field: PDF, JPG, JPEG, PNG (the manual says PDF, JPG, JPEG).

### TC-WIZ-SH-IDCOPY-U02-STAKEHOLDER-ID-COPY-REQUIRED — Stakeholder ID Copy is mandatory: without a file the step cannot be completed
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-SH-IDCOPY-U02-STAKEHOLDER-ID-COPY-REQUIRED.spec.ts`
- Notes: Manual: TC_SH_IDCOPY_U02. LIVE: Allowed formats on the live field: PDF, JPG, JPEG, PNG (the manual says PDF, JPG, JPEG).

### TC-WIZ-SH-IDCOPY-U03-STAKEHOLDER-ID-COPY-MALWARE-REJECTED — The EICAR test file is detected and rejected for Stakeholder ID Copy with a clear message
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-SH-IDCOPY-U03-STAKEHOLDER-ID-COPY-MALWARE-REJECTED.spec.ts`
- Notes: Manual: TC_SH_IDCOPY_U03. LIVE: Allowed formats on the live field: PDF, JPG, JPEG, PNG (the manual says PDF, JPG, JPEG).

### TC-WIZ-SH-IDCOPY-U04-STAKEHOLDER-ID-COPY-UNSUPPORTED-FORMAT-REJECTED — A file in an unsupported format (.exe) is rejected for Stakeholder ID Copy with a message naming the allowed formats
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-SH-IDCOPY-U04-STAKEHOLDER-ID-COPY-UNSUPPORTED-FORMAT-REJECTED.spec.ts`
- Notes: Manual: TC_SH_IDCOPY_U04. LIVE: Allowed formats on the live field: PDF, JPG, JPEG, PNG (the manual says PDF, JPG, JPEG).

### TC-WIZ-SH-IDCOPY-U05-STAKEHOLDER-ID-COPY-OVERSIZE-REJECTED — A file larger than 1 MB is rejected for Stakeholder ID Copy with a size message
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-SH-IDCOPY-U05-STAKEHOLDER-ID-COPY-OVERSIZE-REJECTED.spec.ts`
- Notes: Manual: TC_SH_IDCOPY_U05. LIVE: Allowed formats on the live field: PDF, JPG, JPEG, PNG (the manual says PDF, JPG, JPEG).

### TC-WIZ-SH-IDCOPY-U06-STAKEHOLDER-ID-COPY-CORRUPT-FILE-REJECTED — A corrupted file is rejected for Stakeholder ID Copy with a clear message
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-SH-IDCOPY-U06-STAKEHOLDER-ID-COPY-CORRUPT-FILE-REJECTED.spec.ts`
- Notes: Manual: TC_SH_IDCOPY_U06. LIVE: Allowed formats on the live field: PDF, JPG, JPEG, PNG (the manual says PDF, JPG, JPEG).

### TC-WIZ-SH-IDCOPY-U07-STAKEHOLDER-ID-COPY-REPLACE-FILE-UPDATES-NAME — Choosing a second file for Stakeholder ID Copy replaces the first and shows the new file name
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-SH-IDCOPY-U07-STAKEHOLDER-ID-COPY-REPLACE-FILE-UPDATES-NAME.spec.ts`
- Notes: New (UI gap review 2026-10-14). The file box can be used again without clearing it first (scan answered locally).

### TC-WIZ-SH-IDCOPY-U08-STAKEHOLDER-ID-COPY-CLEAR-FILE-REMOVES-IT-AND-REQUIRES-AGAIN — Clearing the file of Stakeholder ID Copy with the x icon removes it and the field is mandatory again
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-SH-IDCOPY-U08-STAKEHOLDER-ID-COPY-CLEAR-FILE-REMOVES-IT-AND-REQUIRES-AGAIN.spec.ts`
- Notes: New (UI gap review 2026-10-14). The x icon next to the file name must really remove the file (scan answered locally).

### TC-WIZ-SH-IDNUM-01-VALID-ID-NUMBER-ACCEPTED — A valid ID Number is accepted with no validation error
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-SH-IDNUM-01-VALID-ID-NUMBER-ACCEPTED.spec.ts`
- Notes: Manual: TC_SH_IDNUM_01.

### TC-WIZ-SH-IDNUM-02-EMPTY-ID-NUMBER-REJECTED — An empty ID Number shows a "required" message and the step cannot be completed
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-SH-IDNUM-02-EMPTY-ID-NUMBER-REJECTED.spec.ts`
- Notes: Manual: TC_SH_IDNUM_02.

### TC-WIZ-SH-IDNUM-03-INVALID-ID-NUMBER-REJECTED — An invalid ID Number (12@#$) is rejected with a message and the step cannot be completed
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-SH-IDNUM-03-INVALID-ID-NUMBER-REJECTED.spec.ts`
- Notes: Manual: TC_SH_IDNUM_03. LIVE: The field holds at most 15 characters and does not accept a leading space.

### TC-WIZ-SH-IDNUM-04-DUPLICATE-ID-NUMBER-REJECTED — A ID Number that is already used is rejected (needs a real save)
- Priority: Medium
- Type: Negative
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/Not Executed/BE-WIZ-SH-IDNUM-04-DUPLICATE-ID-NUMBER-REJECTED.spec.ts`
- Notes: Manual: TC_SH_IDNUM_04. BLOCKED: Blocked: whether a repeated ID Number is refused is decided by the server when the draft is saved. A real save creates a real entity that cannot be deleted from UAT, so this is not tested. (The wizard saves nothing locally.)

### TC-WIZ-SH-IDTYPE-01-VALID-ID-TYPE-ACCEPTED — A valid ID Type is accepted with no validation error
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-SH-IDTYPE-01-VALID-ID-TYPE-ACCEPTED.spec.ts`
- Notes: Manual: TC_SH_IDTYPE_01.

### TC-WIZ-SH-IDTYPE-02-EMPTY-ID-TYPE-REJECTED — An empty ID Type shows a "required" message and the step cannot be completed
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-SH-IDTYPE-02-EMPTY-ID-TYPE-REJECTED.spec.ts`
- Notes: Manual: TC_SH_IDTYPE_02.

### TC-WIZ-SH-IDTYPE-03-ID-TYPE-OPTIONS-COMPLETE — ID Type offers its complete list of options with no duplicates or blanks
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-SH-IDTYPE-03-ID-TYPE-OPTIONS-COMPLETE.spec.ts`
- Notes: Manual: TC_SH_IDTYPE_03.

### TC-WIZ-SH-IDTYPE-04-CHANGING-ID-TYPE-REVALIDATES-ID-NUMBER — A passport number typed first and then switched to ID Type Emirates ID does not add a stakeholder
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-SH-IDTYPE-04-CHANGING-ID-TYPE-REVALIDATES-ID-NUMBER.spec.ts`
- Notes: New (UI gap review 2026-10-14). A number typed for one ID type must not slip through as another.

### TC-WIZ-SH-MIN01-AT-LEAST-ONE-STAKEHOLDER-REQUIRED — With no stakeholder added the step cannot be completed and a message asks for one
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-SH-MIN01-AT-LEAST-ONE-STAKEHOLDER-REQUIRED.spec.ts`
- Notes: Manual: TC_SH_MIN01.

### TC-WIZ-SH-NAME-01-VALID-STAKEHOLDER-NAME-ACCEPTED — A valid Stakeholder Name is accepted with no validation error
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-SH-NAME-01-VALID-STAKEHOLDER-NAME-ACCEPTED.spec.ts`
- Notes: Manual: TC_SH_NAME_01. LIVE: The field holds at most 50 characters. Errors appear when ADD STAKEHOLDER is pressed.

### TC-WIZ-SH-NAME-02-EMPTY-STAKEHOLDER-NAME-REJECTED — An empty Stakeholder Name shows a "required" message and the step cannot be completed
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-SH-NAME-02-EMPTY-STAKEHOLDER-NAME-REJECTED.spec.ts`
- Notes: Manual: TC_SH_NAME_02. LIVE: The field holds at most 50 characters. Errors appear when ADD STAKEHOLDER is pressed.

### TC-WIZ-SH-NAME-03-SCRIPT-IN-STAKEHOLDER-NAME-INERT — A script in Stakeholder Name runs nothing and is never rendered as markup (it is stripped or rejected)
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-SH-NAME-03-SCRIPT-IN-STAKEHOLDER-NAME-INERT.spec.ts`
- Notes: Manual: TC_SH_NAME_03. LIVE: The field holds at most 50 characters. Errors appear when ADD STAKEHOLDER is pressed.

### TC-WIZ-SH-NAME-04-STAKEHOLDER-NAME-MAX-LENGTH-ENFORCED — Stakeholder Name cannot be longer than its limit of 50 characters
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-SH-NAME-04-STAKEHOLDER-NAME-MAX-LENGTH-ENFORCED.spec.ts`
- Notes: Manual: TC_SH_NAME_04. LIVE: The field holds at most 50 characters. Errors appear when ADD STAKEHOLDER is pressed.

### TC-WIZ-SH-NAME-05-WHITESPACE-ONLY-STAKEHOLDER-NAME-REJECTED — Stakeholder Name made of spaces only is treated as empty: a "required" message shows and the step cannot be completed
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-SH-NAME-05-WHITESPACE-ONLY-STAKEHOLDER-NAME-REJECTED.spec.ts`
- Notes: New (UI gap review 2026-10-14). Spaces are not a value: the box drops them, so the field is empty and mandatory.

### TC-WIZ-SH-NAME-06-NAME-WITH-ACCENT-APOSTROPHE-HYPHEN-KEPT — Stakeholder Name keeps legitimate characters (José Müller, O'Brien-Smith) as typed, or the box says why it cannot
- Priority: High
- Type: Edge
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-SH-NAME-06-NAME-WITH-ACCENT-APOSTROPHE-HYPHEN-KEPT.spec.ts`
- Notes: New (UI gap review 2026-10-14). KNOWN DEFECT (UAT):  (see KI-BE-016). A real name is not altered silently. LIVE: "José Müller" becomes "Jos Mller" and "O'Brien-Smith" becomes "OBrienSmith" with no message (see KI-BE-016).

### TC-WIZ-SH-NAT-01-VALID-NATIONALITY-ACCEPTED — A valid Nationality is accepted with no validation error
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-SH-NAT-01-VALID-NATIONALITY-ACCEPTED.spec.ts`
- Notes: Manual: TC_SH_NAT_01. LIVE: Nationality is a free-text field (letters only), not a dropdown.

### TC-WIZ-SH-NAT-02-EMPTY-NATIONALITY-REJECTED — An empty Nationality shows a "required" message and the step cannot be completed
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-SH-NAT-02-EMPTY-NATIONALITY-REJECTED.spec.ts`
- Notes: Manual: TC_SH_NAT_02.

### TC-WIZ-SH-RES-01-VALID-RESIDENCY-ACCEPTED — A valid Residency is accepted with no validation error
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-SH-RES-01-VALID-RESIDENCY-ACCEPTED.spec.ts`
- Notes: Manual: TC_SH_RES_01. LIVE: Residency is a free-text field (letters only), not a dropdown.

### TC-WIZ-SH-RES-02-EMPTY-RESIDENCY-REJECTED — An empty Residency shows a "required" message and the step cannot be completed
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-SH-RES-02-EMPTY-RESIDENCY-REJECTED.spec.ts`
- Notes: Manual: TC_SH_RES_02.

### TC-WIZ-SH-SHARE-01-VALID-SHARE-PERCENTAGE-ACCEPTED — A valid Share Percentage is accepted with no validation error
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-SH-SHARE-01-VALID-SHARE-PERCENTAGE-ACCEPTED.spec.ts`
- Notes: Manual: TC_SH_SHARE_01.

### TC-WIZ-SH-SHARE-02-EMPTY-SHARE-PERCENTAGE-REJECTED — An empty Share Percentage shows a "required" message and the step cannot be completed
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-SH-SHARE-02-EMPTY-SHARE-PERCENTAGE-REJECTED.spec.ts`
- Notes: Manual: TC_SH_SHARE_02.

### TC-WIZ-SH-SHARE-03-NEGATIVE-OR-ZERO-SHARE-PERCENTAGE-REJECTED — A negative or zero Share Percentage (-5 / 0) is rejected with a message and the step cannot be completed
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-SH-SHARE-03-NEGATIVE-OR-ZERO-SHARE-PERCENTAGE-REJECTED.spec.ts`
- Notes: Manual: TC_SH_SHARE_03.

### TC-WIZ-SH-SHARE-04-NON-NUMERIC-SHARE-PERCENTAGE-REJECTED — Letters in Share Percentage are not accepted
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-SH-SHARE-04-NON-NUMERIC-SHARE-PERCENTAGE-REJECTED.spec.ts`
- Notes: Manual: TC_SH_SHARE_04.

### TC-WIZ-SH-SHARE-05-DECIMAL-SHARE-NOT-SILENTLY-CHANGED — A decimal point typed in Share Percentage is not silently dropped (33.5 must not become 335)
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-SH-SHARE-05-DECIMAL-SHARE-NOT-SILENTLY-CHANGED.spec.ts`
- Notes: New (UI gap review 2026-10-14). Same family as KI-BE-017 if the share box strips the point; the script records what the box does.

### TC-WIZ-SH-SHARE-SUM01-SHARES-OVER-100-REJECTED — Shares that add up to more than 100% (70% + 50%) are rejected and the step cannot be completed
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-SH-SHARE-SUM01-SHARES-OVER-100-REJECTED.spec.ts`
- Notes: Manual: TC_SH_SHARE_SUM01.

### TC-WIZ-SH-SHARE-SUM02-SHARES-EXACTLY-100-ACCEPTED — Shares that add up to exactly 100% (60% + 40%) are accepted and the user moves on to the next step
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-SH-SHARE-SUM02-SHARES-EXACTLY-100-ACCEPTED.spec.ts`
- Notes: Manual: TC_SH_SHARE_SUM02.

### TC-WIZ-STEP-01-PERCENTAGE-INCREASES — The profile completion percentage rises with every completed step and reaches 100% at Review & Submit
- Priority: High
- Type: Positive
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-STEP-01-PERCENTAGE-INCREASES.spec.ts`
- Notes: Manual: TC_STEP_01.

### TC-WIZ-STEP-02-ICONS-SHOW-STATES — The stepper shows one current step, completed steps and pending steps differently
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-STEP-02-ICONS-SHOW-STATES.spec.ts`
- Notes: Manual: TC_STEP_02.

### TC-WIZ-STEP-03-SAVE-BLOCKED-UNTIL-VALID — Save and Proceed does not move on while one mandatory field is invalid, and nothing already typed is lost
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-STEP-03-SAVE-BLOCKED-UNTIL-VALID.spec.ts`
- Notes: Manual: TC_STEP_03.

### TC-WIZ-STEP-04-PREVIOUS-KEEPS-DATA — Previous returns to the earlier step with the data and files still there
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-STEP-04-PREVIOUS-KEEPS-DATA.spec.ts`
- Notes: Manual: TC_STEP_04.

### TC-WIZ-STEP-05-URL-CANNOT-SKIP-AHEAD — Opening the onboarding address directly never skips ahead of the first incomplete step
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-STEP-05-URL-CANNOT-SKIP-AHEAD.spec.ts`
- Notes: Manual: TC_STEP_05.

### TC-WIZ-STEP-06-STEPPER-BACK-NAVIGATION — A completed step can be reopened from the stepper without losing data
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-STEP-06-STEPPER-BACK-NAVIGATION.spec.ts`
- Notes: Manual: TC_STEP_06.

### TC-WIZ-STEP-07-NO-BANK-ACCOUNT-STEP-IN-BUYER-WIZARD — The Buyer onboarding stepper lists Business Info, Commercial License, Articles of Association, Stakeholder, Signatory, Admin, Payment file, Compliance and Review, with no Bank Account step
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-STEP-07-NO-BANK-ACCOUNT-STEP-IN-BUYER-WIZARD.spec.ts`
- Notes: Covers TC_FF_BANK_* and TC_STEP_07 for the Buyer wizard: the stepper has no Bank Account step.

### TC-WIZ-TNC-01-ACCEPT-TERMS-AND-SUBMIT — Accepting the Terms & Conditions and pressing Submit Onboarding sends a complete (non-draft) submission
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-TNC-01-ACCEPT-TERMS-AND-SUBMIT.spec.ts`
- Notes: Manual: TC_TNC_01.

### TC-WIZ-TNC-02-SUBMIT-WITHOUT-TERMS-BLOCKED — Submit Onboarding without accepting the Terms & Conditions is blocked with a message
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-TNC-02-SUBMIT-WITHOUT-TERMS-BLOCKED.spec.ts`
- Notes: Manual: TC_TNC_02.

### TC-WIZ-TNC-03-TERMS-CONTENT-READABLE — The Terms & Conditions and Privacy Policy content opens and is readable
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-TNC-03-TERMS-CONTENT-READABLE.spec.ts`
- Notes: Manual: TC_TNC_03.

### TC-WIZ-TNC-04-TERMS-ACCEPTANCE-KEPT — The accepted Terms & Conditions stay accepted after going back and forward
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-TNC-04-TERMS-ACCEPTANCE-KEPT.spec.ts`
- Notes: Manual: TC_TNC_04.

### TC-WIZ-UI-ADMIN-01-ACCOUNT-ADMIN-LABELS-MARKERS-AND-LIMITS — Account Admin Details shows every field with its label, a * on each mandatory field and the expected length limit
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-UI-ADMIN-01-ACCOUNT-ADMIN-LABELS-MARKERS-AND-LIMITS.spec.ts`
- Notes: New (UI gap review 2026-10-14). Ground truth of the screen captured 2026-10-14: every mandatory field is marked with * in its placeholder, the optional one is not, and each box has its length limit.

### TC-WIZ-UI-AS-01-SIGNATORY-LABELS-MARKERS-AND-LIMITS — Authorized Signatory Details shows every field with its label, a * on each mandatory field and the expected length limit
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-UI-AS-01-SIGNATORY-LABELS-MARKERS-AND-LIMITS.spec.ts`
- Notes: New (UI gap review 2026-10-14). Ground truth of the screen captured 2026-10-14: every mandatory field is marked with * in its placeholder, the optional one is not, and each box has its length limit.

### TC-WIZ-UI-BIZ-01-BUSINESS-INFO-LABELS-MARKERS-AND-LIMITS — Business Info shows every field with its label, a * on each mandatory field (Address Line 2 has none) and the expected length limit
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-UI-BIZ-01-BUSINESS-INFO-LABELS-MARKERS-AND-LIMITS.spec.ts`
- Notes: New (UI gap review 2026-10-14). Ground truth of the screen captured 2026-10-14: every mandatory field is marked with * in its placeholder, the optional one is not, and each box has its length limit.

### TC-WIZ-UI-SH-01-STAKEHOLDER-LABELS-MARKERS-AND-LIMITS — Stakeholder Details shows every field with its label, a * on each mandatory field and the expected length limit
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Entity Page/BE-WIZ-UI-SH-01-STAKEHOLDER-LABELS-MARKERS-AND-LIMITS.spec.ts`
- Notes: New (UI gap review 2026-10-14). Ground truth of the screen captured 2026-10-14: every mandatory field is marked with * in its placeholder, the optional one is not, and each box has its length limit.

## Traceability: manual case to script (tab "Buyer Entity Page", 254 cases)
| Manual case | Description | Script(s) | How matched |
|---|---|---|---|
| TC_ENT_EMPTY_01 | Verify empty state when no entities are registered | BE-ENT-EMPTY-01-NO-ENTITIES-EMPTY-STATE | carries the manual ID |
| TC_ENT_STATS_01 | Verify summary stats bar shows correct counts | BE-ENT-STATS-01-SUMMARY-TILES-MATCH-CARDS | carries the manual ID |
| TC_ENT_STATS_02 | Negative: Verify stats bar does not break when Total Businesses is 0 | BE-ENT-STATS-02-ZERO-ENTITIES-STATS-BAR-STABLE | carries the manual ID |
| TC_ENT_CARD_01 | Verify each entity card displays all expected sections | BE-ENT-CARD-01-CARD-SHOWS-ALL-SECTIONS | carries the manual ID |
| TC_ENT_CARD_02 | Verify approval-status badge reflects the entity's actual status | BE-ENT-CARD-02-BADGE-MATCHES-ACTUAL-STATUS | carries the manual ID |
| TC_ENT_CARD_03 | Verify Basic Information fields are accurate and complete | BE-ENT-CARD-03-BASIC-INFO-FIELDS-COMPLETE | carries the manual ID |
| TC_ENT_CARD_04 | Verify Verification Status section shows PSP and KYC verifier details | BE-ENT-CARD-04-VERIFICATION-STATUS-AND-CONTACTS | carries the manual ID |
| TC_ENT_CARD_05 | Verify Stakeholders section lists all stakeholders with correct share percentages | BE-ENT-CARD-05-STAKEHOLDERS-FIELDS-AND-SHARES | carries the manual ID |
| TC_ENT_CARD_06 | Verify Connected Buyers count matches the number of buyer chips shown | BE-ENT-CARD-06-CONNECTED-BUYERS-COUNT-AND-SEE-ALL | carries the manual ID |
| TC_ENT_CARD_07 | Verify Bank Account Information displays all linked accounts with correct details | BE-ENT-CARD-07-BANK-ACCOUNTS-COMPLETE | carries the manual ID |
| TC_ENT_CARD_08 | Verify Uploaded Documents section lists and allows viewing all entity documents | BE-ENT-CARD-08-UPLOADED-DOCUMENTS-LISTED-AND-OPEN | carries the manual ID |
| TC_ENT_CARD_09 | Negative: Verify a document that fails to load shows a graceful error, not a broken link | BE-ENT-CARD-09-BROKEN-DOCUMENT-SHOWS-GRACEFUL-ERROR | carries the manual ID |
| TC_ENT_MULTI_01 | Verify multiple registered entities are each shown as separate, independent cards | BE-ENT-MULTI-01-CARDS-ARE-INDEPENDENT | carries the manual ID |
| TC_ENT_NAV_01 | Verify 'Entity' menu item is highlighted/active while on this page | BE-ENT-NAV-01-ENTITY-MENU-IS-ACTIVE | carries the manual ID |
| TC_ADDENT_OPEN_01 | Verify clicking 'Add Entity' opens the Add New Entity modal | BE-ADDENT-OPEN-01-MODAL-OPENS-WITH-FIELDS | carries the manual ID |
| TC_ADDENT_NAME_01 | Enter a valid value in 'Business Name' | BE-ADDENT-NAME-01-VALID-BUSINESS-NAME-ACCEPTED | carries the manual ID |
| TC_ADDENT_NAME_02 | Negative: Leave 'Business Name' empty and attempt to submit | BE-ADDENT-NAME-02-EMPTY-BUSINESS-NAME-REJECTED | carries the manual ID |
| TC_ADDENT_EMAIL_01 | Enter a valid 'Business Email Address' | - | not applicable to the Buyer / needs a real save (see Not Executed) |
| TC_ADDENT_EMAIL_02 | Negative: Enter an invalid email format in 'Business Email Address' | - | not applicable to the Buyer / needs a real save (see Not Executed) |
| TC_ADDENT_ADDR_01 | Enter a valid 'Business Address' | BE-ADDENT-ADDR-01-VALID-ADDRESS-ACCEPTED | carries the manual ID |
| TC_ADDENT_ADDR_02 | Negative: Leave 'Business Address' empty and attempt to submit | BE-ADDENT-ADDR-02-EMPTY-ADDRESS-REJECTED | carries the manual ID |
| TC_ADDENT_CITY_01 | Enter a valid 'City' | BE-ADDENT-CITY-01-VALID-CITY-ACCEPTED | carries the manual ID |
| TC_ADDENT_CITY_02 | Negative: Leave 'City' empty and attempt to submit | BE-ADDENT-CITY-02-EMPTY-CITY-REJECTED | carries the manual ID |
| TC_ADDENT_CUR_01 | Select a valid 'Currency' option | BE-ADDENT-CUR-01-VALID-CURRENCY-SELECTED | carries the manual ID |
| TC_ADDENT_CUR_02 | Negative: Leave 'Currency' unselected and attempt to submit | BE-ADDENT-CUR-02-CURRENCY-ALWAYS-SELECTED | carries the manual ID |
| TC_ADDENT_CANCEL_01 | Verify 'Cancel'/close (x) dismisses the modal without creating an entity | BE-ADDENT-CANCEL-01-CLOSE-CREATES-NO-ENTITY | carries the manual ID |
| TC_ADDENT_DUP_01 | Negative: Attempt to add an entity with a Business Name that already exists on the account | BE-ADDENT-DUP-01-DUPLICATE-BUSINESS-NAME-HANDLED | carries the manual ID |
| TC_ADDENT_INJ_01 | Negative: Enter script/special-character injection in 'Business Name' | BE-ADDENT-INJ-01-SCRIPT-IN-BUSINESS-NAME-INERT | carries the manual ID |
| TC_ENT_DEFECT_01 | Verify submitting the Add New Entity modal adds the entity directly without leaving the En | BE-ENT-DEFECT-01-SUBMIT-ADDS-ENTITY-ON-LIST | carries the manual ID |
| TC_ENT_DEFECT_02 | Verify data entered in the Add Entity modal is correctly and completely carried over if th | BE-ENT-DEFECT-02-ENTERED-DATA-CARRIED-INTO-WIZARD | carries the manual ID |
| TC_ENT_DEFECT_03 | Verify the Onboarding Wizard stepper does not show multiple steps as simultaneously comple | BE-ENT-DEFECT-03-STEPPER-SHOWS-ONE-CURRENT-STEP | carries the manual ID |
| TC_ENT_DEFECT_04 | Verify no duplicate or orphaned entity/draft record is created if the user abandons the On | BE-ENT-DEFECT-04-ABANDONED-DRAFT-LEAVES-NO-ENTITY | carries the manual ID |
| TC_FF_BIZ_NAME_01 | Enter valid value in 'Organisation Name' field | BE-WIZ-BIZ-NAME-01-VALID-BUSINESS-NAME-ACCEPTED | same field, same kind of check |
| TC_FF_BIZ_NAME_02 | Leave 'Organisation Name' empty and attempt to proceed | BE-WIZ-BIZ-NAME-02-EMPTY-BUSINESS-NAME-REJECTED | same field, same kind of check |
| TC_FF_BIZ_NAME_03 | Enter script/special-character injection in 'Organisation Name' | BE-WIZ-BIZ-NAME-03-SCRIPT-IN-BUSINESS-NAME-INERT | same field, same kind of check |
| TC_FF_BIZ_NAME_04 | Enter value exceeding maximum length in 'Organisation Name' | BE-WIZ-BIZ-NAME-04-BUSINESS-NAME-MAX-LENGTH-ENFORCED | same field, same kind of check |
| TC_FF_BIZ_TRADE_01 | Enter valid alphanumeric value in 'Trade/RE Reference Number' | BE-WIZ-BIZ-TRADE-01-VALID-COMMERCIAL-LICENSE-NUMBER-ACCEPTED | same field, same kind of check |
| TC_FF_BIZ_TRADE_02 | Leave 'Trade/RE Reference Number' empty and attempt to proceed | BE-WIZ-BIZ-TRADE-02-EMPTY-COMMERCIAL-LICENSE-NUMBER-REJECTED | same field, same kind of check |
| TC_FF_BIZ_TRADE_03 | Enter value with invalid format/characters in 'Trade/RE Reference Number' | BE-WIZ-BIZ-TRADE-03-INVALID-COMMERCIAL-LICENSE-NUMBER-REJECTED | same field, same kind of check |
| TC_FF_BIZ_TRADE_04 | Enter duplicate/already-used value in 'Trade/RE Reference Number' (if uniqueness applies) | BE-WIZ-BIZ-TRADE-05-WHITESPACE-ONLY-COMMERCIAL-LICENSE-NUMBER-REJECTED | same field, nearest by number |
| TC_FF_BIZ_TRN_01 | Enter valid alphanumeric value in 'Tax Registration Number (TRN)' | BE-WIZ-BIZ-TRN-01-VALID-TRN-ACCEPTED | same field, same kind of check |
| TC_FF_BIZ_TRN_02 | Leave 'Tax Registration Number (TRN)' empty and attempt to proceed | BE-WIZ-BIZ-TRN-02-EMPTY-TRN-REJECTED | same field, same kind of check |
| TC_FF_BIZ_TRN_03 | Enter value with invalid format/characters in 'Tax Registration Number (TRN)' | BE-WIZ-BIZ-TRN-03-INVALID-TRN-REJECTED | same field, same kind of check |
| TC_FF_BIZ_TRN_04 | Enter duplicate/already-used value in 'Tax Registration Number (TRN)' (if uniqueness appli | BE-WIZ-BIZ-TRN-05-WHITESPACE-ONLY-TRN-REJECTED | same field, nearest by number |
| TC_FF_BIZ_ADDR1_01 | Enter valid value in 'Address Line 1' field | BE-WIZ-BIZ-ADDR1-01-VALID-ADDRESS-LINE-1-ACCEPTED | same field, same kind of check |
| TC_FF_BIZ_ADDR1_02 | Leave 'Address Line 1' empty and attempt to proceed | BE-WIZ-BIZ-ADDR1-02-EMPTY-ADDRESS-LINE-1-REJECTED | same field, same kind of check |
| TC_FF_BIZ_ADDR1_03 | Enter script/special-character injection in 'Address Line 1' | BE-WIZ-BIZ-ADDR1-03-SCRIPT-IN-ADDRESS-LINE-1-INERT | same field, same kind of check |
| TC_FF_BIZ_ADDR1_04 | Enter value exceeding maximum length in 'Address Line 1' | BE-WIZ-BIZ-ADDR1-04-ADDRESS-LINE-1-MAX-LENGTH-ENFORCED | same field, same kind of check |
| TC_FF_BIZ_ADDR2_01 | Enter valid value in 'Address Line 2' field | BE-WIZ-BIZ-ADDR2-01-VALID-ADDRESS-LINE-2-ACCEPTED | same field, same kind of check |
| TC_FF_BIZ_ADDR2_03 | Enter script/special-character injection in 'Address Line 2' | BE-WIZ-BIZ-ADDR2-03-SCRIPT-IN-ADDRESS-LINE-2-INERT | same field, same kind of check |
| TC_FF_BIZ_ADDR2_04 | Enter value exceeding maximum length in 'Address Line 2' | BE-WIZ-BIZ-ADDR2-04-ADDRESS-LINE-2-MAX-LENGTH-ENFORCED | same field, same kind of check |
| TC_FF_BIZ_CITY_01 | Enter valid value in 'City' field | BE-WIZ-BIZ-CITY-01-VALID-CITY-ACCEPTED | same field, same kind of check |
| TC_FF_BIZ_CITY_02 | Leave 'City' empty and attempt to proceed | BE-WIZ-BIZ-CITY-02-EMPTY-CITY-REJECTED | same field, same kind of check |
| TC_FF_BIZ_CITY_03 | Enter script/special-character injection in 'City' | BE-WIZ-BIZ-CITY-03-SCRIPT-IN-CITY-INERT | same field, same kind of check |
| TC_FF_BIZ_CITY_04 | Enter value exceeding maximum length in 'City' | BE-WIZ-BIZ-CITY-04-CITY-MAX-LENGTH-ENFORCED | same field, same kind of check |
| TC_FF_BIZ_ZIP_01 | Enter valid alphanumeric value in 'ZIP Code / Area Code' | BE-WIZ-BIZ-ZIP-01-VALID-ZIP-CODE-ACCEPTED | same field, same kind of check |
| TC_FF_BIZ_ZIP_02 | Leave 'ZIP Code / Area Code' empty and attempt to proceed | BE-WIZ-BIZ-ZIP-02-EMPTY-ZIP-CODE-REJECTED | same field, same kind of check |
| TC_FF_BIZ_ZIP_03 | Enter value with invalid format/characters in 'ZIP Code / Area Code' | BE-WIZ-BIZ-ZIP-03-INVALID-ZIP-CODE-REJECTED | same field, same kind of check |
| TC_FF_BIZ_ZIP_04 | Enter duplicate/already-used value in 'ZIP Code / Area Code' (if uniqueness applies) | BE-WIZ-BIZ-ZIP-05-WHITESPACE-ONLY-ZIP-CODE-REJECTED | same field, nearest by number |
| TC_FF_BIZ_COUNTRY_01 | Select a valid option in 'Country' dropdown | BE-WIZ-BIZ-COUNTRY-02-COUNTRY-ALWAYS-SELECTED | same field, nearest by number |
| TC_FF_BIZ_COUNTRY_02 | Leave 'Country' dropdown unselected and attempt to proceed | BE-WIZ-BIZ-COUNTRY-02-COUNTRY-ALWAYS-SELECTED | same field, same kind of check |
| TC_FF_BIZ_COUNTRY_03 | Verify 'Country' dropdown options are complete and correctly labeled | BE-WIZ-BIZ-COUNTRY-03-COUNTRY-IS-A-FIXED-VALUE | same field, nearest by number |
| TC_FF_BIZ_MOBILE_01 | Enter a valid mobile number with country code in 'Mobile Number' | BE-WIZ-BIZ-MOBILE-01-VALID-MOBILE-NUMBER-ACCEPTED | same field, same kind of check |
| TC_FF_BIZ_MOBILE_02 | Leave 'Mobile Number' empty and attempt to proceed | BE-WIZ-BIZ-MOBILE-02-EMPTY-MOBILE-NUMBER-REJECTED | same field, same kind of check |
| TC_FF_BIZ_MOBILE_03 | Enter an invalid/incomplete number in 'Mobile Number' | BE-WIZ-BIZ-MOBILE-03-INVALID-MOBILE-NUMBER-REJECTED | same field, same kind of check |
| TC_FF_BIZ_VAT_01 | Enter valid alphanumeric value in 'VAT Registration Number' | BE-WIZ-BIZ-ABSENT-01 | field is not on the Buyer step |
| TC_FF_BIZ_VAT_02 | Leave 'VAT Registration Number' empty and attempt to proceed | BE-WIZ-BIZ-ABSENT-01 | field is not on the Buyer step |
| TC_FF_BIZ_VAT_03 | Enter value with invalid format/characters in 'VAT Registration Number' | BE-WIZ-BIZ-ABSENT-01 | field is not on the Buyer step |
| TC_FF_BIZ_VAT_04 | Enter duplicate/already-used value in 'VAT Registration Number' (if uniqueness applies) | BE-WIZ-BIZ-ABSENT-01 | field is not on the Buyer step |
| TC_FF_BIZ_WEB_01 | Enter a valid URL in 'Website Address' | BE-WIZ-BIZ-ABSENT-01 | field is not on the Buyer step |
| TC_FF_BIZ_WEB_02 | Leave 'Website Address' empty and attempt to proceed | BE-WIZ-BIZ-ABSENT-01 | field is not on the Buyer step |
| TC_FF_BIZ_WEB_03 | Enter an invalid URL format in 'Website Address' | BE-WIZ-BIZ-ABSENT-01 | field is not on the Buyer step |
| TC_FF_BIZ_ESTAB_01 | Select a valid option in 'Establishment Type' dropdown | BE-WIZ-BIZ-ABSENT-01 | field is not on the Buyer step |
| TC_FF_BIZ_ESTAB_02 | Leave 'Establishment Type' dropdown unselected and attempt to proceed | BE-WIZ-BIZ-ABSENT-01 | field is not on the Buyer step |
| TC_FF_BIZ_ESTAB_03 | Verify 'Establishment Type' dropdown options are complete and correctly labeled | BE-WIZ-BIZ-ABSENT-01 | field is not on the Buyer step |
| TC_FF_BIZ_YEARS_01 | Enter a valid positive number in 'Years in Business' | BE-WIZ-BIZ-ABSENT-01 | field is not on the Buyer step |
| TC_FF_BIZ_YEARS_02 | Leave 'Years in Business' empty and attempt to proceed | BE-WIZ-BIZ-ABSENT-01 | field is not on the Buyer step |
| TC_FF_BIZ_YEARS_03 | Enter a negative or zero value in 'Years in Business' | BE-WIZ-BIZ-ABSENT-01 | field is not on the Buyer step |
| TC_FF_BIZ_YEARS_04 | Enter non-numeric characters in 'Years in Business' | BE-WIZ-BIZ-ABSENT-01 | field is not on the Buyer step |
| TC_FF_BIZ_NATURE_01 | Enter valid value in 'Nature of Business' field | BE-WIZ-BIZ-ABSENT-01 | field is not on the Buyer step |
| TC_FF_BIZ_NATURE_02 | Leave 'Nature of Business' empty and attempt to proceed | BE-WIZ-BIZ-ABSENT-01 | field is not on the Buyer step |
| TC_FF_BIZ_NATURE_03 | Enter script/special-character injection in 'Nature of Business' | BE-WIZ-BIZ-ABSENT-01 | field is not on the Buyer step |
| TC_FF_BIZ_NATURE_04 | Enter value exceeding maximum length in 'Nature of Business' | BE-WIZ-BIZ-ABSENT-01 | field is not on the Buyer step |
| TC_FF_BIZ_ANNUAL_01 | Enter a valid amount with currency selected for 'Annual Projected Volume' | BE-WIZ-BIZ-ABSENT-01 | field is not on the Buyer step |
| TC_FF_BIZ_ANNUAL_02 | Leave 'Annual Projected Volume' amount empty and attempt to proceed | BE-WIZ-BIZ-ABSENT-01 | field is not on the Buyer step |
| TC_FF_BIZ_ANNUAL_03 | Enter a negative or zero amount in 'Annual Projected Volume' | BE-WIZ-BIZ-ABSENT-01 | field is not on the Buyer step |
| TC_FF_BIZ_ANNUAL_04 | Leave currency dropdown for 'Annual Projected Volume' unselected (if no default) | BE-WIZ-BIZ-ABSENT-01 | field is not on the Buyer step |
| TC_FF_BIZ_ANNUAL_05 | Cross-field consistency check for 'Annual Projected Volume' against related volume/value f | BE-WIZ-BIZ-ABSENT-01 | field is not on the Buyer step |
| TC_FF_BIZ_MONTHVOL_01 | Enter a valid amount with currency selected for 'Expected Monthly Transaction Volume' | BE-WIZ-BIZ-ABSENT-01 | field is not on the Buyer step |
| TC_FF_BIZ_MONTHVOL_02 | Leave 'Expected Monthly Transaction Volume' amount empty and attempt to proceed | BE-WIZ-BIZ-ABSENT-01 | field is not on the Buyer step |
| TC_FF_BIZ_MONTHVOL_03 | Enter a negative or zero amount in 'Expected Monthly Transaction Volume' | BE-WIZ-BIZ-ABSENT-01 | field is not on the Buyer step |
| TC_FF_BIZ_MONTHVOL_04 | Leave currency dropdown for 'Expected Monthly Transaction Volume' unselected (if no defaul | BE-WIZ-BIZ-ABSENT-01 | field is not on the Buyer step |
| TC_FF_BIZ_MONTHVOL_05 | Cross-field consistency check for 'Expected Monthly Transaction Volume' against related vo | BE-WIZ-BIZ-ABSENT-01 | field is not on the Buyer step |
| TC_FF_BIZ_AVGVAL_01 | Enter a valid amount with currency selected for 'Average Transaction Value' | BE-WIZ-BIZ-ABSENT-01 | field is not on the Buyer step |
| TC_FF_BIZ_AVGVAL_02 | Leave 'Average Transaction Value' amount empty and attempt to proceed | BE-WIZ-BIZ-ABSENT-01 | field is not on the Buyer step |
| TC_FF_BIZ_AVGVAL_03 | Enter a negative or zero amount in 'Average Transaction Value' | BE-WIZ-BIZ-ABSENT-01 | field is not on the Buyer step |
| TC_FF_BIZ_AVGVAL_04 | Leave currency dropdown for 'Average Transaction Value' unselected (if no default) | BE-WIZ-BIZ-ABSENT-01 | field is not on the Buyer step |
| TC_FF_BIZ_AVGVAL_05 | Cross-field consistency check for 'Average Transaction Value' against related volume/value | BE-WIZ-BIZ-ABSENT-01 | field is not on the Buyer step |
| TC_FF_BIZ_MAXDAILY_01 | Enter a valid amount with currency selected for 'Maximum Daily Volume' | BE-WIZ-BIZ-ABSENT-01 | field is not on the Buyer step |
| TC_FF_BIZ_MAXDAILY_02 | Leave 'Maximum Daily Volume' amount empty and attempt to proceed | BE-WIZ-BIZ-ABSENT-01 | field is not on the Buyer step |
| TC_FF_BIZ_MAXDAILY_03 | Enter a negative or zero amount in 'Maximum Daily Volume' | BE-WIZ-BIZ-ABSENT-01 | field is not on the Buyer step |
| TC_FF_BIZ_MAXDAILY_04 | Leave currency dropdown for 'Maximum Daily Volume' unselected (if no default) | BE-WIZ-BIZ-ABSENT-01 | field is not on the Buyer step |
| TC_FF_BIZ_MAXDAILY_05 | Cross-field consistency check for 'Maximum Daily Volume' against related volume/value fiel | BE-WIZ-BIZ-ABSENT-01 | field is not on the Buyer step |
| TC_FF_BIZ_HIGHTXN_01 | Enter a valid amount with currency selected for 'Highest Single Transaction Value' | BE-WIZ-BIZ-ABSENT-01 | field is not on the Buyer step |
| TC_FF_BIZ_HIGHTXN_02 | Leave 'Highest Single Transaction Value' amount empty and attempt to proceed | BE-WIZ-BIZ-ABSENT-01 | field is not on the Buyer step |
| TC_FF_BIZ_HIGHTXN_03 | Enter a negative or zero amount in 'Highest Single Transaction Value' | BE-WIZ-BIZ-ABSENT-01 | field is not on the Buyer step |
| TC_FF_BIZ_HIGHTXN_04 | Leave currency dropdown for 'Highest Single Transaction Value' unselected (if no default) | BE-WIZ-BIZ-ABSENT-01 | field is not on the Buyer step |
| TC_FF_BIZ_HIGHTXN_05 | Cross-field consistency check for 'Highest Single Transaction Value' against related volum | BE-WIZ-BIZ-ABSENT-01 | field is not on the Buyer step |
| TC_FF_BIZ_LICNUM_01 | Enter valid Freight Forwarder / IATA-FIATA License Number (if present) | - | not applicable to the Buyer / needs a real save (see Not Executed) |
| TC_FF_BIZ_LOGO_U01 | Upload a clean file in an allowed format for 'Business Logo' | BE-WIZ-BIZ-LOGO-U01-BUSINESS-LOGO-CLEAN-FILE-ACCEPTED | same upload number |
| TC_FF_BIZ_LOGO_U02 | Attempt to proceed without uploading 'Business Logo' (mandatory) | BE-WIZ-BIZ-LOGO-U02-BUSINESS-LOGO-REQUIRED | same upload number |
| TC_FF_BIZ_LOGO_U03 | Upload the EICAR antivirus test file to 'Business Logo' | BE-WIZ-BIZ-LOGO-U03-BUSINESS-LOGO-MALWARE-REJECTED | same upload number |
| TC_FF_BIZ_LOGO_U04 | Upload a file in an unsupported format to 'Business Logo' | BE-WIZ-BIZ-LOGO-U04-BUSINESS-LOGO-UNSUPPORTED-FORMAT-REJECTED | same upload number |
| TC_FF_BIZ_LOGO_U05 | Upload a file exceeding the maximum size limit for 'Business Logo' | BE-WIZ-BIZ-LOGO-U05-BUSINESS-LOGO-OVERSIZE-REJECTED | same upload number |
| TC_FF_BIZ_LOGO_U06 | Upload a corrupted/malformed file to 'Business Logo' | BE-WIZ-BIZ-LOGO-U06-BUSINESS-LOGO-CORRUPT-FILE-REJECTED | same upload number |
| TC_FF_CLIC_U01 | Upload a clean file in an allowed format for 'Commercial License Proof' | BE-WIZ-CLIC-U01-COMMERCIAL-LICENSE-PROOF-CLEAN-FILE-ACCEPTED | same upload number |
| TC_FF_CLIC_U02 | Attempt to proceed without uploading 'Commercial License Proof' (mandatory) | BE-WIZ-CLIC-U02-COMMERCIAL-LICENSE-PROOF-REQUIRED | same upload number |
| TC_FF_CLIC_U03 | Upload the EICAR antivirus test file to 'Commercial License Proof' | BE-WIZ-CLIC-U03-COMMERCIAL-LICENSE-PROOF-MALWARE-REJECTED | same upload number |
| TC_FF_CLIC_U04 | Upload a file in an unsupported format to 'Commercial License Proof' | BE-WIZ-CLIC-U04-COMMERCIAL-LICENSE-PROOF-UNSUPPORTED-FORMAT-REJECTED | same upload number |
| TC_FF_CLIC_U05 | Upload a file exceeding the maximum size limit for 'Commercial License Proof' | BE-WIZ-CLIC-U05-COMMERCIAL-LICENSE-PROOF-OVERSIZE-REJECTED | same upload number |
| TC_FF_CLIC_U06 | Upload a corrupted/malformed file to 'Commercial License Proof' | BE-WIZ-CLIC-U06-COMMERCIAL-LICENSE-PROOF-CORRUPT-FILE-REJECTED | same upload number |
| TC_FF_CLIC_EXP01 | Upload a Commercial License document expiring in more than 21 days | - | not applicable to the Buyer / needs a real save (see Not Executed) |
| TC_FF_CLIC_EXP02 | Upload a Commercial License document expiring within 21 days | - | not applicable to the Buyer / needs a real save (see Not Executed) |
| TC_FF_CLIC_EXP03 | Upload a Commercial License document that has already expired | - | not applicable to the Buyer / needs a real save (see Not Executed) |
| TC_FF_AOA_U01 | Upload a clean file in an allowed format for 'Articles of Association Proof' | BE-WIZ-AOA-U01-ARTICLES-OF-ASSOCIATION-PROOF-CLEAN-FILE-ACCEPTED | same upload number |
| TC_FF_AOA_U02 | Attempt to proceed without uploading 'Articles of Association Proof' (mandatory) | BE-WIZ-AOA-U02-ARTICLES-OF-ASSOCIATION-PROOF-REQUIRED | same upload number |
| TC_FF_AOA_U03 | Upload the EICAR antivirus test file to 'Articles of Association Proof' | BE-WIZ-AOA-U03-ARTICLES-OF-ASSOCIATION-PROOF-MALWARE-REJECTED | same upload number |
| TC_FF_AOA_U04 | Upload a file in an unsupported format to 'Articles of Association Proof' | BE-WIZ-AOA-U04-ARTICLES-OF-ASSOCIATION-PROOF-UNSUPPORTED-FORMAT-REJECTED | same upload number |
| TC_FF_AOA_U05 | Upload a file exceeding the maximum size limit for 'Articles of Association Proof' | BE-WIZ-AOA-U05-ARTICLES-OF-ASSOCIATION-PROOF-OVERSIZE-REJECTED | same upload number |
| TC_FF_AOA_U06 | Upload a corrupted/malformed file to 'Articles of Association Proof' | BE-WIZ-AOA-U06-ARTICLES-OF-ASSOCIATION-PROOF-CORRUPT-FILE-REJECTED | same upload number |
| TC_FF_SH_NAME_01 | Enter valid value in 'Stakeholder Name' field | BE-WIZ-SH-NAME-01-VALID-STAKEHOLDER-NAME-ACCEPTED | same field, same kind of check |
| TC_FF_SH_NAME_02 | Leave 'Stakeholder Name' empty and attempt to proceed | BE-WIZ-SH-NAME-02-EMPTY-STAKEHOLDER-NAME-REJECTED | same field, same kind of check |
| TC_FF_SH_NAME_03 | Enter script/special-character injection in 'Stakeholder Name' | BE-WIZ-SH-NAME-03-SCRIPT-IN-STAKEHOLDER-NAME-INERT | same field, same kind of check |
| TC_FF_SH_NAME_04 | Enter value exceeding maximum length in 'Stakeholder Name' | BE-WIZ-SH-NAME-04-STAKEHOLDER-NAME-MAX-LENGTH-ENFORCED | same field, same kind of check |
| TC_FF_SH_DOB_01 | Enter a valid past date in 'Date of Birth' | BE-WIZ-SH-DOB-01-VALID-DATE-OF-BIRTH-ACCEPTED | same field, same kind of check |
| TC_FF_SH_DOB_02 | Leave 'Date of Birth' empty and attempt to proceed | BE-WIZ-SH-DOB-02-EMPTY-DATE-OF-BIRTH-REJECTED | same field, same kind of check |
| TC_FF_SH_DOB_03 | Enter a future date in 'Date of Birth' (where not logically valid) | BE-WIZ-SH-DOB-01-VALID-DATE-OF-BIRTH-ACCEPTED | same field, same kind of check |
| TC_FF_SH_DOB_04 | Enter a date implying the person is a minor in 'Date of Birth' (age-restricted fields only | BE-WIZ-SH-DOB-05-IMPLAUSIBLE-OLD-DATE-OF-BIRTH-REJECTED | same field, same kind of check |
| TC_FF_SH_NAT_01 | Select a valid option in 'Nationality' dropdown | BE-WIZ-SH-NAT-01-VALID-NATIONALITY-ACCEPTED | same field, same kind of check |
| TC_FF_SH_NAT_02 | Leave 'Nationality' dropdown unselected and attempt to proceed | BE-WIZ-SH-NAT-02-EMPTY-NATIONALITY-REJECTED | same field, same kind of check |
| TC_FF_SH_NAT_03 | Verify 'Nationality' dropdown options are complete and correctly labeled | BE-WIZ-SH-NAT-01-VALID-NATIONALITY-ACCEPTED | same field, nearest by number |
| TC_FF_SH_RES_01 | Select a valid option in 'Residency' dropdown | BE-WIZ-SH-RES-01-VALID-RESIDENCY-ACCEPTED | same field, same kind of check |
| TC_FF_SH_RES_02 | Leave 'Residency' dropdown unselected and attempt to proceed | BE-WIZ-SH-RES-02-EMPTY-RESIDENCY-REJECTED | same field, same kind of check |
| TC_FF_SH_RES_03 | Verify 'Residency' dropdown options are complete and correctly labeled | BE-WIZ-SH-RES-01-VALID-RESIDENCY-ACCEPTED | same field, nearest by number |
| TC_FF_SH_SHARE_01 | Enter a valid positive number in 'Share Percentage' | BE-WIZ-SH-SHARE-01-VALID-SHARE-PERCENTAGE-ACCEPTED | same field, same kind of check |
| TC_FF_SH_SHARE_02 | Leave 'Share Percentage' empty and attempt to proceed | BE-WIZ-SH-SHARE-02-EMPTY-SHARE-PERCENTAGE-REJECTED | same field, same kind of check |
| TC_FF_SH_SHARE_03 | Enter a negative or zero value in 'Share Percentage' | BE-WIZ-SH-SHARE-03-NEGATIVE-OR-ZERO-SHARE-PERCENTAGE-REJECTED | same field, same kind of check |
| TC_FF_SH_SHARE_04 | Enter non-numeric characters in 'Share Percentage' | BE-WIZ-SH-SHARE-04-NON-NUMERIC-SHARE-PERCENTAGE-REJECTED | same field, same kind of check |
| TC_FF_SH_IDTYPE_01 | Select a valid option in 'ID Type' dropdown | BE-WIZ-SH-IDTYPE-01-VALID-ID-TYPE-ACCEPTED | same field, same kind of check |
| TC_FF_SH_IDTYPE_02 | Leave 'ID Type' dropdown unselected and attempt to proceed | BE-WIZ-SH-IDTYPE-02-EMPTY-ID-TYPE-REJECTED | same field, same kind of check |
| TC_FF_SH_IDTYPE_03 | Verify 'ID Type' dropdown options are complete and correctly labeled | BE-WIZ-SH-IDTYPE-03-ID-TYPE-OPTIONS-COMPLETE | same field, nearest by number |
| TC_FF_SH_IDNUM_01 | Enter valid alphanumeric value in 'ID Number' | BE-WIZ-SH-IDNUM-01-VALID-ID-NUMBER-ACCEPTED | same field, same kind of check |
| TC_FF_SH_IDNUM_02 | Leave 'ID Number' empty and attempt to proceed | BE-WIZ-SH-IDNUM-02-EMPTY-ID-NUMBER-REJECTED | same field, same kind of check |
| TC_FF_SH_IDNUM_03 | Enter value with invalid format/characters in 'ID Number' | BE-WIZ-SH-IDNUM-03-INVALID-ID-NUMBER-REJECTED | same field, same kind of check |
| TC_FF_SH_IDNUM_04 | Enter duplicate/already-used value in 'ID Number' (if uniqueness applies) | BE-WIZ-SH-IDNUM-01-VALID-ID-NUMBER-ACCEPTED | same field, nearest by number |
| TC_FF_SH_IDCOPY_U01 | Upload a clean file in an allowed format for 'Stakeholder ID Copy' | BE-WIZ-SH-IDCOPY-U01-STAKEHOLDER-ID-COPY-CLEAN-FILE-ACCEPTED | same upload number |
| TC_FF_SH_IDCOPY_U02 | Attempt to proceed without uploading 'Stakeholder ID Copy' (mandatory) | BE-WIZ-SH-IDCOPY-U02-STAKEHOLDER-ID-COPY-REQUIRED | same upload number |
| TC_FF_SH_IDCOPY_U03 | Upload the EICAR antivirus test file to 'Stakeholder ID Copy' | BE-WIZ-SH-IDCOPY-U03-STAKEHOLDER-ID-COPY-MALWARE-REJECTED | same upload number |
| TC_FF_SH_IDCOPY_U04 | Upload a file in an unsupported format to 'Stakeholder ID Copy' | BE-WIZ-SH-IDCOPY-U04-STAKEHOLDER-ID-COPY-UNSUPPORTED-FORMAT-REJECTED | same upload number |
| TC_FF_SH_IDCOPY_U05 | Upload a file exceeding the maximum size limit for 'Stakeholder ID Copy' | BE-WIZ-SH-IDCOPY-U05-STAKEHOLDER-ID-COPY-OVERSIZE-REJECTED | same upload number |
| TC_FF_SH_IDCOPY_U06 | Upload a corrupted/malformed file to 'Stakeholder ID Copy' | BE-WIZ-SH-IDCOPY-U06-STAKEHOLDER-ID-COPY-CORRUPT-FILE-REJECTED | same upload number |
| TC_FF_SH_ADD01 | Add multiple stakeholders successfully | BE-WIZ-SH-ADD01-MULTIPLE-STAKEHOLDERS-LISTED | same field (single script) |
| TC_FF_SH_ADD02 | Edit or remove a previously added stakeholder | BE-WIZ-SH-ADD01-MULTIPLE-STAKEHOLDERS-LISTED | same field (single script) |
| TC_FF_SH_SHARE_SUM01 | Total share percentage across all stakeholders must not exceed 100% | BE-WIZ-SH-SHARE-05-DECIMAL-SHARE-NOT-SILENTLY-CHANGED | same field, nearest by number |
| TC_FF_SH_SHARE_SUM02 | Total share percentage across all stakeholders equals exactly 100% | BE-WIZ-SH-SHARE-SUM01-SHARES-OVER-100-REJECTED | same field, nearest by number |
| TC_FF_SH_MIN01 | At least one stakeholder must be added before proceeding | BE-WIZ-SH-ADD01-MULTIPLE-STAKEHOLDERS-LISTED | same field (single script) |
| TC_FF_AS_NAME_01 | Enter valid value in 'Authorized Signatory Name' field | BE-WIZ-AS-NAME-01-VALID-AUTHORIZED-SIGNATORY-NAME-ACCEPTED | same field, same kind of check |
| TC_FF_AS_NAME_02 | Leave 'Authorized Signatory Name' empty and attempt to proceed | BE-WIZ-AS-NAME-02-EMPTY-AUTHORIZED-SIGNATORY-NAME-REJECTED | same field, same kind of check |
| TC_FF_AS_NAME_03 | Enter script/special-character injection in 'Authorized Signatory Name' | BE-WIZ-AS-NAME-03-SCRIPT-IN-AUTHORIZED-SIGNATORY-NAME-INERT | same field, same kind of check |
| TC_FF_AS_NAME_04 | Enter value exceeding maximum length in 'Authorized Signatory Name' | BE-WIZ-AS-NAME-04-AUTHORIZED-SIGNATORY-NAME-MAX-LENGTH-ENFORCED | same field, same kind of check |
| TC_FF_AS_DESIG_01 | Enter valid value in 'Designation' field | BE-WIZ-AS-DESIG-01-VALID-DESIGNATION-ACCEPTED | same field, same kind of check |
| TC_FF_AS_DESIG_02 | Leave 'Designation' empty and attempt to proceed | BE-WIZ-AS-DESIG-02-EMPTY-DESIGNATION-REJECTED | same field, same kind of check |
| TC_FF_AS_DESIG_03 | Enter script/special-character injection in 'Designation' | BE-WIZ-AS-DESIG-03-SCRIPT-IN-DESIGNATION-INERT | same field, same kind of check |
| TC_FF_AS_DESIG_04 | Enter value exceeding maximum length in 'Designation' | BE-WIZ-AS-DESIG-04-DESIGNATION-MAX-LENGTH-ENFORCED | same field, same kind of check |
| TC_FF_AS_EMAIL_01 | Enter a valid email in 'Email' | BE-WIZ-AS-EMAIL-01-VALID-EMAIL-ACCEPTED | same field, same kind of check |
| TC_FF_AS_EMAIL_02 | Leave 'Email' empty and attempt to proceed | BE-WIZ-AS-EMAIL-02-EMPTY-EMAIL-REJECTED | same field, same kind of check |
| TC_FF_AS_EMAIL_03 | Enter an invalid email format in 'Email' | BE-WIZ-AS-EMAIL-03-INVALID-EMAIL-REJECTED | same field, same kind of check |
| TC_FF_AS_DOB_01 | Enter a valid past date in 'Date of Birth' | BE-WIZ-AS-DOB-01-VALID-DATE-OF-BIRTH-ACCEPTED | same field, same kind of check |
| TC_FF_AS_DOB_02 | Leave 'Date of Birth' empty and attempt to proceed | BE-WIZ-AS-DOB-02-EMPTY-DATE-OF-BIRTH-REJECTED | same field, same kind of check |
| TC_FF_AS_DOB_03 | Enter a future date in 'Date of Birth' (where not logically valid) | BE-WIZ-AS-DOB-01-VALID-DATE-OF-BIRTH-ACCEPTED | same field, same kind of check |
| TC_FF_AS_DOB_04 | Enter a date implying the person is a minor in 'Date of Birth' (age-restricted fields only | BE-WIZ-AS-DOB-05-IMPLAUSIBLE-OLD-DATE-OF-BIRTH-REJECTED | same field, same kind of check |
| TC_FF_AS_NAT_01 | Select a valid option in 'Nationality' dropdown | BE-WIZ-AS-NAT-01-VALID-NATIONALITY-ACCEPTED | same field, same kind of check |
| TC_FF_AS_NAT_02 | Leave 'Nationality' dropdown unselected and attempt to proceed | BE-WIZ-AS-NAT-02-EMPTY-NATIONALITY-REJECTED | same field, same kind of check |
| TC_FF_AS_NAT_03 | Verify 'Nationality' dropdown options are complete and correctly labeled | BE-WIZ-AS-NAT-01-VALID-NATIONALITY-ACCEPTED | same field, nearest by number |
| TC_FF_AS_RES_01 | Select a valid option in 'Residency' dropdown | BE-WIZ-AS-RES-01-VALID-RESIDENCY-ACCEPTED | same field, same kind of check |
| TC_FF_AS_RES_02 | Leave 'Residency' dropdown unselected and attempt to proceed | BE-WIZ-AS-RES-02-EMPTY-RESIDENCY-REJECTED | same field, same kind of check |
| TC_FF_AS_RES_03 | Verify 'Residency' dropdown options are complete and correctly labeled | BE-WIZ-AS-RES-01-VALID-RESIDENCY-ACCEPTED | same field, nearest by number |
| TC_FF_AS_IDTYPE_01 | Select a valid option in 'ID Type' dropdown | BE-WIZ-AS-IDTYPE-01-VALID-ID-TYPE-ACCEPTED | same field, same kind of check |
| TC_FF_AS_IDTYPE_02 | Leave 'ID Type' dropdown unselected and attempt to proceed | BE-WIZ-AS-IDTYPE-02-EMPTY-ID-TYPE-REJECTED | same field, same kind of check |
| TC_FF_AS_IDTYPE_03 | Verify 'ID Type' dropdown options are complete and correctly labeled | BE-WIZ-AS-IDTYPE-03-ID-TYPE-OPTIONS-COMPLETE | same field, nearest by number |
| TC_FF_AS_IDNUM_01 | Enter valid alphanumeric value in 'ID Number' | BE-WIZ-AS-IDNUM-01-VALID-ID-NUMBER-ACCEPTED | same field, same kind of check |
| TC_FF_AS_IDNUM_02 | Leave 'ID Number' empty and attempt to proceed | BE-WIZ-AS-IDNUM-02-EMPTY-ID-NUMBER-REJECTED | same field, same kind of check |
| TC_FF_AS_IDNUM_03 | Enter value with invalid format/characters in 'ID Number' | BE-WIZ-AS-IDNUM-03-INVALID-ID-NUMBER-REJECTED | same field, same kind of check |
| TC_FF_AS_IDNUM_04 | Enter duplicate/already-used value in 'ID Number' (if uniqueness applies) | BE-WIZ-AS-IDNUM-01-VALID-ID-NUMBER-ACCEPTED | same field, nearest by number |
| TC_FF_AS_UPLOAD_CHK01 | Confirm whether an ID Copy upload is required for Authorized Signatory | BE-WIZ-AS-UPLOAD-CHK01-NO-ID-COPY-UPLOAD-ON-SIGNATORY | same field, nearest by number |
| TC_FF_ADMIN_NAME_01 | Select a valid option in 'Admin Name' dropdown | BE-WIZ-ADMIN-NAME-01-VALID-ADMIN-NAME-ACCEPTED | same field, same kind of check |
| TC_FF_ADMIN_NAME_02 | Leave 'Admin Name' dropdown unselected and attempt to proceed | BE-WIZ-ADMIN-NAME-02-EMPTY-ADMIN-NAME-REJECTED | same field, same kind of check |
| TC_FF_ADMIN_NAME_03 | Verify 'Admin Name' dropdown options are complete and correctly labeled | BE-WIZ-ADMIN-NAME-04-WHITESPACE-ONLY-ADMIN-NAME-REJECTED | same field, nearest by number |
| TC_FF_ADMIN_MOBILE_01 | Enter a valid mobile number with country code in 'Admin Mobile Number' | BE-WIZ-ADMIN-MOBILE-01-VALID-ADMIN-MOBILE-NUMBER-ACCEPTED | same field, same kind of check |
| TC_FF_ADMIN_MOBILE_02 | Leave 'Admin Mobile Number' empty and attempt to proceed | BE-WIZ-ADMIN-MOBILE-02-EMPTY-ADMIN-MOBILE-NUMBER-REJECTED | same field, same kind of check |
| TC_FF_ADMIN_MOBILE_03 | Enter an invalid/incomplete number in 'Admin Mobile Number' | BE-WIZ-ADMIN-MOBILE-03-INVALID-ADMIN-MOBILE-NUMBER-REJECTED | same field, same kind of check |
| TC_FF_ADMIN_EMAIL01 | Admin Email field is correctly pre-populated and read-only (if applicable) | BE-WIZ-ADMIN-EIDCOPY-U01-EMIRATES-ID-COPY-CLEAN-FILE-ACCEPTED | same field (single script) |
| TC_FF_ADMIN_EIDNUM_01 | Enter valid alphanumeric value in 'Emirates ID Number' | BE-WIZ-ADMIN-EIDNUM-01-VALID-EMIRATES-ID-NUMBER-ACCEPTED | same field, same kind of check |
| TC_FF_ADMIN_EIDNUM_02 | Leave 'Emirates ID Number' empty and attempt to proceed | BE-WIZ-ADMIN-EIDNUM-02-EMPTY-EMIRATES-ID-NUMBER-REJECTED | same field, same kind of check |
| TC_FF_ADMIN_EIDNUM_03 | Enter value with invalid format/characters in 'Emirates ID Number' | BE-WIZ-ADMIN-EIDNUM-03-INVALID-EMIRATES-ID-NUMBER-REJECTED | same field, same kind of check |
| TC_FF_ADMIN_EIDNUM_04 | Enter duplicate/already-used value in 'Emirates ID Number' (if uniqueness applies) | BE-WIZ-ADMIN-EIDNUM-05-EMIRATES-ID-MUST-BE-EXACTLY-15-DIGITS | same field, nearest by number |
| TC_FF_ADMIN_EIDCOPY_U01 | Upload a clean file in an allowed format for 'Emirates ID Copy' | BE-WIZ-ADMIN-EIDCOPY-U01-EMIRATES-ID-COPY-CLEAN-FILE-ACCEPTED | same upload number |
| TC_FF_ADMIN_EIDCOPY_U02 | Attempt to proceed without uploading 'Emirates ID Copy' (mandatory) | BE-WIZ-ADMIN-EIDCOPY-U02-EMIRATES-ID-COPY-REQUIRED | same upload number |
| TC_FF_ADMIN_EIDCOPY_U03 | Upload the EICAR antivirus test file to 'Emirates ID Copy' | BE-WIZ-ADMIN-EIDCOPY-U03-EMIRATES-ID-COPY-MALWARE-REJECTED | same upload number |
| TC_FF_ADMIN_EIDCOPY_U04 | Upload a file in an unsupported format to 'Emirates ID Copy' | BE-WIZ-ADMIN-EIDCOPY-U04-EMIRATES-ID-COPY-UNSUPPORTED-FORMAT-REJECTED | same upload number |
| TC_FF_ADMIN_EIDCOPY_U05 | Upload a file exceeding the maximum size limit for 'Emirates ID Copy' | BE-WIZ-ADMIN-EIDCOPY-U05-EMIRATES-ID-COPY-OVERSIZE-REJECTED | same upload number |
| TC_FF_ADMIN_EIDCOPY_U06 | Upload a corrupted/malformed file to 'Emirates ID Copy' | BE-WIZ-ADMIN-EIDCOPY-U06-EMIRATES-ID-COPY-CORRUPT-FILE-REJECTED | same upload number |
| TC_FF_ADMIN_SELECT01 | Selecting an existing Admin from the dropdown auto-fills their details | BE-WIZ-ADMIN-EIDCOPY-U01-EMIRATES-ID-COPY-CLEAN-FILE-ACCEPTED | same field (single script) |
| TC_FF_INV_PDF_TEMPLATE_U01 | Upload a clean file in an allowed format for 'Invoice PDF Template' | - | not applicable to the Buyer / needs a real save (see Not Executed) |
| TC_FF_INV_PDF_TEMPLATE_U03 | Upload the EICAR antivirus test file to 'Invoice PDF Template' | - | not applicable to the Buyer / needs a real save (see Not Executed) |
| TC_FF_INV_PDF_TEMPLATE_U04 | Upload a file in an unsupported format to 'Invoice PDF Template' | - | not applicable to the Buyer / needs a real save (see Not Executed) |
| TC_FF_INV_PDF_TEMPLATE_U05 | Upload a file exceeding the maximum size limit for 'Invoice PDF Template' | - | not applicable to the Buyer / needs a real save (see Not Executed) |
| TC_FF_INV_PDF_TEMPLATE_U06 | Upload a corrupted/malformed file to 'Invoice PDF Template' | - | not applicable to the Buyer / needs a real save (see Not Executed) |
| TC_FF_INV_CSV_TEMPLATE_U01 | Upload a clean file in an allowed format for 'Invoice CSV Template' | - | not applicable to the Buyer / needs a real save (see Not Executed) |
| TC_FF_INV_CSV_TEMPLATE_U03 | Upload the EICAR antivirus test file to 'Invoice CSV Template' | - | not applicable to the Buyer / needs a real save (see Not Executed) |
| TC_FF_INV_CSV_TEMPLATE_U04 | Upload a file in an unsupported format to 'Invoice CSV Template' | - | not applicable to the Buyer / needs a real save (see Not Executed) |
| TC_FF_INV_CSV_TEMPLATE_U05 | Upload a file exceeding the maximum size limit for 'Invoice CSV Template' | - | not applicable to the Buyer / needs a real save (see Not Executed) |
| TC_FF_INV_CSV_TEMPLATE_U06 | Upload a corrupted/malformed file to 'Invoice CSV Template' | - | not applicable to the Buyer / needs a real save (see Not Executed) |
| TC_FF_INVTEMP_INJ01 | CSV formula/command injection payload in Invoice CSV Template | - | not applicable to the Buyer / needs a real save (see Not Executed) |
| TC_FF_TNC_01 | Accept Terms & Conditions and proceed | BE-WIZ-TNC-01-ACCEPT-TERMS-AND-SUBMIT | same area and number |
| TC_FF_TNC_02 | Attempt to proceed without accepting Terms & Conditions | BE-WIZ-TNC-02-SUBMIT-WITHOUT-TERMS-BLOCKED | same area and number |
| TC_FF_TNC_03 | Full Terms & Conditions content is accessible and readable | BE-WIZ-TNC-03-TERMS-CONTENT-READABLE | same area and number |
| TC_FF_TNC_04 | Terms & Conditions acceptance is persisted if the user navigates back and forward | BE-WIZ-TNC-04-TERMS-ACCEPTANCE-KEPT | same area and number |
| TC_FF_TNC_05 | Freight Forwarders-specific Terms & Conditions content differs correctly from Airlines' te | - | not applicable to the Buyer / needs a real save (see Not Executed) |
| TC_FF_COMP_01 | Complete all mandatory compliance declarations/fields and proceed | BE-WIZ-COMP-01-COMPLETE-DECLARATIONS-PROCEED | same area and number |
| TC_FF_COMP_02 | Attempt to proceed with mandatory compliance items incomplete | BE-WIZ-COMP-02-INCOMPLETE-DECLARATIONS-BLOCKED | same area and number |
| TC_FF_COMP_03 | Compliance step icon in the stepper reflects correct completion state | BE-WIZ-COMP-03-STEPPER-ICON-COMPLETED | same area and number |
| TC_FF_COMP_04 | Freight Forwarders compliance requirements differ correctly from Airlines' compliance requ | BE-WIZ-COMP-04-YES-TO-PEP-SHOWS-REJECTION-WARNING | same area and number |
| TC_FF_REVIEW_01 | Review screen accurately displays all data entered across every step | BE-WIZ-REVIEW-01-REVIEW-SHOWS-ALL-DATA | same area and number |
| TC_FF_REVIEW_02 | Edit' links/icons on the Review screen navigate back to the correct step | BE-WIZ-REVIEW-02-EDIT-LINKS-OPEN-RIGHT-STEP | same area and number |
| TC_FF_REVIEW_03 | Editing a value from the Review screen and returning updates the Review screen correctly | BE-WIZ-REVIEW-03-EDITED-VALUE-UPDATES-REVIEW | same area and number |
| TC_FF_REVIEW_04 | Final Submit is blocked if any mandatory step is incomplete | BE-WIZ-REVIEW-04-INCOMPLETE-STEP-BLOCKS-SUBMIT | same area and number |
| TC_FF_REVIEW_05 | Final Submit succeeds when all steps are complete | BE-WIZ-REVIEW-05-FINAL-SUBMIT-BLOCKED | same area and number |
| TC_FF_REVIEW_06 | Review screen correctly omits the Bank Account Details section (not part of this flow) | BE-WIZ-REVIEW-06-DOCUMENT-DOWNLOAD-BUTTONS-WORK | same area and number |
| TC_FF_STEP_01 | Profile completion percentage increases correctly as each step is completed | BE-WIZ-STEP-01-PERCENTAGE-INCREASES | same area and number |
| TC_FF_STEP_02 | Stepper icons visually reflect current, completed, and pending states | BE-WIZ-STEP-02-ICONS-SHOW-STATES | same area and number |
| TC_FF_STEP_03 | Save and Proceed' is disabled/blocked until all mandatory fields in the current step are v | BE-WIZ-STEP-03-SAVE-BLOCKED-UNTIL-VALID | same area and number |
| TC_FF_STEP_04 | Previous' button retains previously entered data without loss | BE-WIZ-STEP-04-PREVIOUS-KEEPS-DATA | same area and number |
| TC_FF_STEP_05 | Directly navigating to a later step via URL manipulation is blocked | BE-WIZ-STEP-05-URL-CANNOT-SKIP-AHEAD | same area and number |
| TC_FF_STEP_06 | Stepper allows navigating back to any previously completed step freely | BE-WIZ-STEP-06-STEPPER-BACK-NAVIGATION | same area and number |
| TC_FF_STEP_07 | Stepper for Freight Forwarders correctly excludes the Bank Account Details step | BE-WIZ-STEP-07 | no Bank Account step in the Buyer wizard |
| TC_FF_DRAFT_01 | Complete 3 steps, log out, and resume at the correct step with data intact on re-login | BE-WIZ-DRAFT-01-DRAFT-AND-RESUME-01-BLOCKED | same area and number |
| TC_FF_DRAFT_02 | Partially completed step (not fully saved) behaves consistently on resume | BE-WIZ-DRAFT-02-DRAFT-AND-RESUME-02-BLOCKED | same area and number |
| TC_FF_DRAFT_03 | Draft data for uploaded files is retained correctly across sessions | BE-WIZ-DRAFT-03-DRAFT-AND-RESUME-03-BLOCKED | same area and number |
| TC_FF_DRAFT_04 | Resuming onboarding does not duplicate stakeholders already added | BE-WIZ-DRAFT-04-DRAFT-AND-RESUME-04-BLOCKED | same area and number |
| TC_FF_DRAFT_05 | Resuming as a different user does not expose another user's draft data | BE-WIZ-DRAFT-05-DRAFT-AND-RESUME-05-BLOCKED | same area and number |
| TC_FF_DRAFT_06 | Draft resumes to the correct step even after a long period of inactivity | BE-WIZ-DRAFT-06-DRAFT-AND-RESUME-06-BLOCKED | same area and number |
| TC_FF_DRAFT_07 | Browser refresh mid-step does not lose already-saved steps | BE-WIZ-DRAFT-07-DRAFT-AND-RESUME-07-BLOCKED | same area and number |
| TC_FF_DRAFT_08 | Same navigation/redirect behaviour confirmed regardless of which step the user stopped at | BE-WIZ-DRAFT-08-DRAFT-AND-RESUME-08-BLOCKED | same area and number |
