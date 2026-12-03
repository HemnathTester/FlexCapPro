# Supplier Entity — Test Cases

Module: **supplier-entity** (Entity page: entity cards and summary tiles, the Add New Entity pop-up, and what happens after it is submitted)
Criticality: **Critical** (identity and money: the entity record carries the bank accounts, KYC/PSP status and stakeholders that payments depend on). Edge and negative coverage is deliberately heavy; the plain-language journeys are in `Supplier-Entity-UserScenarios.md`.
Source of truth used: `knowledge/doc/Flexcap_Pro_Regression_Usermodule_Testcases 1.xlsx` tab "Supplier Entity" (288 manual cases, all covered here), live UAT screens captured 2026-10-13 (locator map: `locator-maps/Supplier-Entity-Elements.md`).
**Structure (same rule as the Help module): one script per manual case.** The three manual sections that belong to this module (Entity list and detail view: 14, Add Entity modal fields: 14, Defect - Add Entity navigation: 5) each have their own scenario: **33 scenarios from manual cases** (18 Positive, 8 Negative, 7 Edge), 5 are `@known-defect`, 4 are blocked placeholders (`test.fixme`). **Whole module now: 429 scripts** (see the last sections).
**Scope (updated):** all 288 manual cases on the tab are in this document and in this folder: 33 entity-page cases (18 Positive, 8 Negative, 7 Edge; 5 `@known-defect`, 4 blocked `test.fixme`) in the sections above, plus the 255 onboarding-wizard cases (`SE-WIZ-*`) in the last section. This replaces the earlier decision to defer the 255 wizard cases to business-onboarding; they overlap the "Supplier Onboarding" tab, so reuse the same scripts there instead of writing them twice.
Regression set: SE-ENT-STATS-01-SUMMARY-TILES-MATCH-CARDS, SE-ENT-CARD-01-CARD-SHOWS-ALL-SECTIONS, SE-ENT-CARD-07-BANK-ACCOUNTS-COMPLETE, SE-ENT-MULTI-01-CARDS-ARE-INDEPENDENT, SE-ADDENT-OPEN-01-MODAL-OPENS-WITH-FIELDS, SE-ENT-DEFECT-01-SUBMIT-ADDS-ENTITY-ON-LIST, SE-ENT-DEFECT-04-ABANDONED-DRAFT-LEAVES-NO-ENTITY.

Current state of the module (2026-10-22, after the final re-runs): 429 scripts: 38 Entity page, 43 Add New Entity pop-up, 348 onboarding wizard; **410 run: 342 pass, 68 fail and every one of those is an `@known-defect` script (KI-SE-001..031)**; 19 are blocked placeholders (`Not Executed/`).

Run: `npm run test -- --product=chrome --module="Supplier Entity"` (add `--scenario=<ID>` for one scenario).
Account: Supplier from `.env` (OTP is the UAT default 000000). One login is reused for the whole run (UAT rate-limits logins). **No scenario creates anything in UAT:** the Add New Entity pop-up only stores a draft in the browser session, and no wizard step is ever saved.

### TC-SE-ADDENT-ADDR-01-VALID-ADDRESS-ACCEPTED — A valid Address is accepted with no validation error
- Priority: Medium
- Type: Positive
- Preconditions: Add New Entity pop-up open. Nothing is submitted.
- Test Data: Address: PO-56 STREET, GYNE BUILDING
- Steps:
  1. Enter the Address.
  2. Leave the field.
- Expected Result: The value is kept and no Address error is shown.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ADDENT-ADDR-01-VALID-ADDRESS-ACCEPTED.spec.ts`
- Notes: Manual: TC_ADDENT_ADDR_01.

### TC-SE-ADDENT-ADDR-02-EMPTY-ADDRESS-REJECTED — An empty Address shows "Address is required." and the pop-up cannot be submitted
- Priority: Medium
- Type: Negative
- Preconditions: Add New Entity pop-up open. Nothing is submitted.
- Test Data: Address: (empty)
- Steps:
  1. Fill Business Name, City and Business Type.
  2. Click into Address and leave it empty.
- Expected Result: "Address is required." is shown and Add Entity stays disabled.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ADDENT-ADDR-02-EMPTY-ADDRESS-REJECTED.spec.ts`
- Notes: Manual: TC_ADDENT_ADDR_02. Manual says "Business Address is required"; live says "Address is required.".

### TC-SE-ADDENT-CANCEL-01-CLOSE-CREATES-NO-ENTITY — Closing the pop-up with the x or Esc creates no entity and sends nothing to the server
- Priority: Low
- Type: Edge
- Preconditions: Signed in as the Supplier from .env (OTP 000000), entity "PRODUBAI AIRLINES - Dubai"; the account has 3 entities.
- Test Data: Name SHOULD NOT BE CREATED, address Nowhere 1, city Dubai
- Steps:
  1. Open the pop-up, fill the fields, close it with the x.
  2. Open it again, type a name, press Esc.
- Expected Result: The pop-up closes, the entity list is unchanged, nothing appears with that name and no write request is sent to the server.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ADDENT-CANCEL-01-CLOSE-CREATES-NO-ENTITY.spec.ts`
- Notes: Manual: TC_ADDENT_CANCEL_01. The live pop-up has an x (and Esc), no Cancel button.

### TC-SE-ADDENT-CITY-01-VALID-CITY-ACCEPTED — A valid City is accepted with no validation error
- Priority: Medium
- Type: Positive
- Preconditions: Add New Entity pop-up open. Nothing is submitted.
- Test Data: City: Sydney
- Steps:
  1. Enter the City.
  2. Leave the field.
- Expected Result: The value is kept and no City error is shown.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ADDENT-CITY-01-VALID-CITY-ACCEPTED.spec.ts`
- Notes: Manual: TC_ADDENT_CITY_01.

### TC-SE-ADDENT-CITY-02-EMPTY-CITY-REJECTED — An empty City shows "City is required." and the pop-up cannot be submitted
- Priority: Medium
- Type: Negative
- Preconditions: Add New Entity pop-up open. Nothing is submitted.
- Test Data: City: (empty)
- Steps:
  1. Fill Business Name, Address and Business Type.
  2. Click into City and leave it empty.
- Expected Result: "City is required." is shown and Add Entity stays disabled.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ADDENT-CITY-02-EMPTY-CITY-REJECTED.spec.ts`
- Notes: Manual: TC_ADDENT_CITY_02.

### TC-SE-ADDENT-CUR-01-VALID-CURRENCY-SELECTED — Choosing a Currency from the list keeps the selection with no validation error
- Priority: Medium
- Type: Positive
- Preconditions: Add New Entity pop-up open. Nothing is submitted.
- Test Data: Currency: AED
- Steps:
  1. Click the Currency pill.
  2. Choose AED from the list.
- Expected Result: AED is offered, the selection is kept and no Currency error is shown.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ADDENT-CUR-01-VALID-CURRENCY-SELECTED.spec.ts`
- Notes: Manual: TC_ADDENT_CUR_01.

### TC-SE-ADDENT-CUR-02-CURRENCY-ALWAYS-SELECTED — Currency always has a value (AED by default), so it can never be left unselected
- Priority: Medium
- Type: Negative
- Preconditions: Add New Entity pop-up open. Nothing is submitted.
- Test Data: Currency: left untouched
- Steps:
  1. Open the pop-up and do not touch Currency.
  2. Open the Currency list.
- Expected Result: Currency already shows AED, so it can never be unselected; no Currency error; no blank option in the list.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ADDENT-CUR-02-CURRENCY-ALWAYS-SELECTED.spec.ts`
- Notes: Manual: TC_ADDENT_CUR_02. The manual case expects "Currency is required"; live, a value is always preselected (same pattern as Query Type in the Help module).

### TC-SE-ADDENT-DUP-01-DUPLICATE-BUSINESS-NAME-HANDLED — Submitting a Business Name that already exists is handled cleanly (a duplicate warning, or accepted by design) with no error and nothing created
- Priority: Medium
- Type: Negative
- Preconditions: Signed in as the Supplier from .env (OTP 000000), entity "PRODUBAI AIRLINES - Dubai"; the account has 3 entities.
- Test Data: Business Name: PRODUBAI AIRLINES (already registered)
- Steps:
  1. Fill the pop-up with an existing Business Name.
  2. Submit it.
  3. Go back to the Entity list.
- Expected Result: Handled cleanly: either a duplicate warning or accepted by design, with no uncaught error, no raw technical text, nothing created in UAT, and the same entities on the list.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ADDENT-DUP-01-DUPLICATE-BUSINESS-NAME-HANDLED.spec.ts`
- Notes: Manual: TC_ADDENT_DUP_01. The manual case says to confirm the intended rule with the BA. The report records what was observed (annotation "observed").

### TC-SE-ADDENT-INJ-01-SCRIPT-IN-BUSINESS-NAME-INERT — A script in Business Name runs nothing, is never rendered as markup and causes no error
- Priority: Medium
- Type: Negative
- Preconditions: Signed in as the Supplier from .env (OTP 000000), entity "PRODUBAI AIRLINES - Dubai"; the account has 3 entities.
- Test Data: Business Name: <script>alert(1)</script>
- Steps:
  1. Enter the payload in Business Name and fill the rest.
  2. Submit and open the wizard's Business Info step.
- Expected Result: No script runs (no dialog), no injected script element, the text is escaped in the markup, and there is no page error. Live: the text is accepted and carried to the wizard as plain text.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ADDENT-INJ-01-SCRIPT-IN-BUSINESS-NAME-INERT.spec.ts`
- Notes: Manual: TC_ADDENT_INJ_01.

### TC-SE-ADDENT-NAME-01-VALID-BUSINESS-NAME-ACCEPTED — A valid Business Name is accepted with no validation error
- Priority: Medium
- Type: Positive
- Preconditions: Add New Entity pop-up open. Nothing is submitted.
- Test Data: Business Name: PRODUBAI AIRLINES
- Steps:
  1. Enter the Business Name.
  2. Leave the field.
- Expected Result: The value is kept and no Business Name error is shown.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ADDENT-NAME-01-VALID-BUSINESS-NAME-ACCEPTED.spec.ts`
- Notes: Manual: TC_ADDENT_NAME_01.

### TC-SE-ADDENT-NAME-02-EMPTY-BUSINESS-NAME-REJECTED — An empty Business Name shows "Business Name is required" and the pop-up cannot be submitted
- Priority: High
- Type: Negative
- Preconditions: Add New Entity pop-up open. Nothing is submitted.
- Test Data: Business Name: (empty); Address, City and type filled
- Steps:
  1. Fill Address, City and Business Type.
  2. Click into Business Name and leave it empty.
- Expected Result: "Business Name is required" is shown and Add Entity stays disabled.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ADDENT-NAME-02-EMPTY-BUSINESS-NAME-REJECTED.spec.ts`
- Notes: Manual: TC_ADDENT_NAME_02. The live message has no full stop (the Address and City messages do).

### TC-SE-ADDENT-OPEN-01-MODAL-OPENS-WITH-FIELDS — Add Entity (top button and left menu) opens the Add New Entity pop-up with Business Name, Address, City, Currency and Business Type
- Priority: High
- Type: Positive
- Preconditions: Signed in as the Supplier from .env (OTP 000000), entity "PRODUBAI AIRLINES - Dubai"; the account has 3 entities.
- Test Data: N/A
- Steps:
  1. On the Entity page click Add Entity (top button).
  2. Close it and click Add Entity in the left menu.
- Expected Result: The "Add New Entity" pop-up opens from both places with Business Name *, Address *, City *, Currency (AED) and a Buyer / Supplier Business Type toggle; Add Entity is disabled until the form is valid.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ADDENT-OPEN-01-MODAL-OPENS-WITH-FIELDS.spec.ts`
- Notes: Manual: TC_ADDENT_OPEN_01. Live differs from the manual case: there is NO Business Email Address field (see SE-ADDENT-EMAIL-01/02) and the label is "Address", not "Business Address".

### TC-SE-ENT-CARD-01-CARD-SHOWS-ALL-SECTIONS — An entity card shows its name, status badge and all seven information sections
- Priority: High
- Type: Positive
- Preconditions: Signed in as the Supplier from .env (OTP 000000), entity "PRODUBAI AIRLINES - Dubai"; the account has 3 entities.
- Test Data: Entity: PRODUBAI AIRLINES (APPROVED)
- Steps:
  1. Open the Entity page.
  2. Expand the first card.
- Expected Result: The card shows the entity name, the APPROVED badge and all seven sections: Basic Information, Verification Status, Contact Information, Stakeholders, Connected Buyers, Bank Account Information, Uploaded Documents.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ENT-CARD-01-CARD-SHOWS-ALL-SECTIONS.spec.ts`
- Notes: Manual: TC_ENT_CARD_01.

### TC-SE-ENT-CARD-02-BADGE-MATCHES-ACTUAL-STATUS — Every entity card shows a status badge that matches the entity's real approval and PSP status
- Priority: Medium
- Type: Positive
- Preconditions: Signed in as the Supplier from .env (OTP 000000), entity "PRODUBAI AIRLINES - Dubai"; the account has 3 entities.
- Test Data: Three entities: two approved (one also BPSP SUPPLIER), one KYC_PENDING (id 843, PSP not verified).
- Steps:
  1. Open the Entity page and read the businesses returned by the API.
  2. Compare each card header badge with that entity's real status.
- Expected Result: Approved entities show APPROVED, BPSP entities also show BPSP SUPPLIER, and an entity that is not approved shows a badge that says so.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ENT-CARD-02-BADGE-MATCHES-ACTUAL-STATUS.spec.ts`
- Notes: Manual: TC_ENT_CARD_02. KNOWN DEFECT in UAT: the third entity (KYC pending, PSP not verified) shows no status badge at all (see KI-SE-002).

### TC-SE-ENT-CARD-03-BASIC-INFO-FIELDS-COMPLETE — Basic Information shows Customer ID, License Number, Mobile, Location, Address, Currency, Created and Updated with non-empty values
- Priority: Medium
- Type: Positive
- Preconditions: Signed in as the Supplier from .env (OTP 000000), entity "PRODUBAI AIRLINES - Dubai"; the account has 3 entities.
- Test Data: Customer ID, License Number, Mobile, Location, Address, Currency, Created, Updated
- Steps:
  1. Open the Entity page and expand the first card.
  2. Read every Basic Information field.
- Expected Result: All eight fields have non-empty values (some values are masked, for example ****9384); Currency is AED; Created and Updated are dates like "May 5, 2026".
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ENT-CARD-03-BASIC-INFO-FIELDS-COMPLETE.spec.ts`
- Notes: Manual: TC_ENT_CARD_03. KNOWN DEFECT in UAT data: the approved entity PRODUBAI AIRLINES shows an empty Customer ID (the API returns customerUniqueId null). The BPSP entity shows FCP-UAE-38 (see KI-SE-003).

### TC-SE-ENT-CARD-04-VERIFICATION-STATUS-AND-CONTACTS — An approved entity shows PSP Verified and KYC Verified as YES and lists both verifiers with e-mail and assigned date
- Priority: Medium
- Type: Positive
- Preconditions: Signed in as the Supplier from .env (OTP 000000), entity "PRODUBAI AIRLINES - Dubai"; the account has 3 entities.
- Test Data: Approved entity; verifiers shown in Contact Information (Pavan Kumar, Vigneshwaran)
- Steps:
  1. Expand the first card.
  2. Read PSP Verified and KYC Verified.
  3. Read the Contact Information block.
- Expected Result: PSP Verified and KYC Verified are YES, and both verifiers are listed with an e-mail address and an assigned date.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ENT-CARD-04-VERIFICATION-STATUS-AND-CONTACTS.spec.ts`
- Notes: Manual: TC_ENT_CARD_04. Manual says "PSP Verified by / KYC Verified by"; live, YES/NO is in Verification Status and the verifier names are in Contact Information beside it.

### TC-SE-ENT-CARD-05-STAKEHOLDERS-FIELDS-AND-SHARES — Stakeholders show all seven fields and their share percentages are valid and total at most 100%
- Priority: Medium
- Type: Positive
- Preconditions: Signed in as the Supplier from .env (OTP 000000), entity "PRODUBAI AIRLINES - Dubai"; the account has 3 entities.
- Test Data: Stakeholder: HELVIN PETER SON, 38%
- Steps:
  1. Expand the first card.
  2. Read the Stakeholders block.
  3. Sum the Share Percentage values.
- Expected Result: Each stakeholder shows Name, Date of Birth, Nationality, Residency, Share Percentage, ID Type and ID Number; each share is above 0 and at most 100, and the total is at most 100%.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ENT-CARD-05-STAKEHOLDERS-FIELDS-AND-SHARES.spec.ts`
- Notes: Manual: TC_ENT_CARD_05. The card lists one stakeholder at 38%, so a total of exactly 100% is not expected.

### TC-SE-ENT-CARD-06-CONNECTED-BUYERS-COUNT-AND-SEE-ALL — The Connected Buyers header count matches the buyers shown: up to three chips, SEE ALL for more, and an empty message for none
- Priority: Low
- Type: Positive
- Preconditions: Signed in as the Supplier from .env (OTP 000000), entity "PRODUBAI AIRLINES - Dubai"; the account has 3 entities.
- Test Data: First entity: Connected Buyers (6); third entity: Connected Buyers (0)
- Steps:
  1. Expand the first card and read the "Connected Buyers (N)" header.
  2. Count the buyer chips.
  3. If N is more than 3, click SEE ALL.
  4. Expand the third entity.
- Expected Result: At most three chips are shown (the count when N is 3 or less); SEE ALL appears for more and opens the Buyers page; an entity with no buyers shows "Connected Buyers (0)" and "No Client Details found".
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ENT-CARD-06-CONNECTED-BUYERS-COUNT-AND-SEE-ALL.spec.ts`
- Notes: Manual: TC_ENT_CARD_06. Live differs from the manual case: the count in the header can be larger than the chips shown (maximum three chips, then SEE ALL).

### TC-SE-ENT-CARD-07-BANK-ACCOUNTS-COMPLETE — Bank Account Information lists every linked account with its details, one PRIMARY account and no duplicates
- Priority: High
- Type: Positive
- Preconditions: Signed in as the Supplier from .env (OTP 000000), entity "PRODUBAI AIRLINES - Dubai"; the account has 3 entities.
- Test Data: 3 accounts: FAB BANK in AED (PRIMARY), KWD and USD
- Steps:
  1. Expand the first card.
  2. Read Bank Account Information.
- Expected Result: Three account blocks, each with Bank Name, Account Name, Account Number, IBAN and Currency; exactly one is PRIMARY; account numbers and IBANs are distinct; IBANs are masked, not cut off; currencies are AED, KWD, USD.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ENT-CARD-07-BANK-ACCOUNTS-COMPLETE.spec.ts`
- Notes: Manual: TC_ENT_CARD_07. Values are masked by design.

### TC-SE-ENT-CARD-08-UPLOADED-DOCUMENTS-LISTED-AND-OPEN — Uploaded Documents lists every document with its file name and clicking a document opens or downloads it
- Priority: Medium
- Type: Positive
- Preconditions: Signed in as the Supplier from .env (OTP 000000), entity "PRODUBAI AIRLINES - Dubai"; the account has 3 entities.
- Test Data: Business Logo, Commercial License Proof (Commercial_License_Proof.pdf), Articles of Association, Invoice Template, Invoice CSV Template
- Steps:
  1. Expand the first card.
  2. Read Uploaded Documents.
  3. Click Commercial_License_Proof.pdf.
- Expected Result: All five documents are listed with their file names; the click opens, downloads or requests the file.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ENT-CARD-08-UPLOADED-DOCUMENTS-LISTED-AND-OPEN.spec.ts`
- Notes: Manual: TC_ENT_CARD_08.

### TC-SE-ENT-CARD-09-BROKEN-DOCUMENT-SHOWS-GRACEFUL-ERROR — A document whose file cannot be loaded shows a clear error and the Entity page keeps working
- Priority: Low
- Type: Negative
- Preconditions: Signed in as the Supplier from .env (OTP 000000), entity "PRODUBAI AIRLINES - Dubai"; the account has 3 entities. The document request is simulated as 404 "File not found" (GET /auth/business/business-docs/<id>).
- Test Data: Simulated 404 for Commercial_License_Proof.pdf
- Steps:
  1. Expand the first card.
  2. Make the document request fail (404).
  3. Click Commercial_License_Proof.pdf.
- Expected Result: A clear message such as "File not found" is shown; the page keeps working, there is no uncaught error and no raw technical text.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ENT-CARD-09-BROKEN-DOCUMENT-SHOWS-GRACEFUL-ERROR.spec.ts`
- Notes: Manual: TC_ENT_CARD_09. KNOWN DEFECT in UAT: nothing is shown at all (no message, no toast); the click silently does nothing (see KI-SE-004). The page itself stays stable.

### TC-SE-ENT-DEFECT-01-SUBMIT-ADDS-ENTITY-ON-LIST — After a valid Add New Entity submit the user stays on the Entity list and the new entity appears as a card, not in the full onboarding wizard
- Priority: High
- Type: Positive
- Preconditions: Signed in as the Supplier from .env (OTP 000000), entity "PRODUBAI AIRLINES - Dubai"; the account has 3 entities. Only a browser draft is stored, so nothing is created in UAT.
- Test Data: Business Name QA AUTOMATION SUPPLIER 01, Address PO-56 STREET, GYNE BUILDING, City DUBAI, Supplier
- Steps:
  1. Click Add Entity.
  2. Fill the pop-up with valid data.
  3. Submit and watch where the app goes.
- Expected Result: The user stays on the Entity list and the new entity appears as a card (or a scoped flow opens for that entity only), not the full onboarding wizard.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ENT-DEFECT-01-SUBMIT-ADDS-ENTITY-ON-LIST.spec.ts`
- Notes: Manual: TC_ENT_DEFECT_01. KNOWN DEFECT in UAT, confirmed in the manual recording: the app redirects into the full multi-step wizard ("Welcome to AmpliFi"). Expected behaviour to be confirmed with the BA/Product (see KI-SE-005).

### TC-SE-ENT-DEFECT-02-ENTERED-DATA-CARRIED-INTO-WIZARD — The Business Name, Address and City entered in the pop-up are pre-filled correctly in the wizard's Business Info step
- Priority: High
- Type: Positive
- Preconditions: Signed in as the Supplier from .env (OTP 000000), entity "PRODUBAI AIRLINES - Dubai"; the account has 3 entities.
- Test Data: Business Name QA AUTOMATION SUPPLIER 01, Address PO-56 STREET, GYNE BUILDING, City DUBAI
- Steps:
  1. Fill and submit the pop-up.
  2. On the wizard's Business Info step compare the pre-filled fields.
- Expected Result: Business Name, Address Line 1 and City equal what was entered, Address Line 2 stays empty and Country is United Arab Emirates.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ENT-DEFECT-02-ENTERED-DATA-CARRIED-INTO-WIZARD.spec.ts`
- Notes: Manual: TC_ENT_DEFECT_02. The redirect itself is SE-ENT-DEFECT-01; if it ever stops, the script opens the wizard by address and still checks the carried data.

### TC-SE-ENT-DEFECT-03-STEPPER-SHOWS-ONE-CURRENT-STEP — For a new entity the wizard stepper highlights only Business Info; every other step looks pending
- Priority: Medium
- Type: Edge
- Preconditions: Signed in as the Supplier from .env (OTP 000000), entity "PRODUBAI AIRLINES - Dubai"; the account has 3 entities. Wizard opened with a browser draft only.
- Test Data: N/A
- Steps:
  1. Open the wizard for a new entity.
  2. Read the left stepper.
- Expected Result: Eleven titles (the Business Details heading and ten steps); only Business Info is current, no step looks complete and the later steps are muted.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ENT-DEFECT-03-STEPPER-SHOWS-ONE-CURRENT-STEP.spec.ts`
- Notes: Manual: TC_ENT_DEFECT_03.

### TC-SE-ENT-DEFECT-04-ABANDONED-DRAFT-LEAVES-NO-ENTITY — After submitting the pop-up and abandoning the wizard the entity list, tiles and account data are unchanged
- Priority: Medium
- Type: Edge
- Preconditions: Signed in as the Supplier from .env (OTP 000000), entity "PRODUBAI AIRLINES - Dubai"; the account has 3 entities.
- Test Data: Business Name QA AUTOMATION ABANDONED
- Steps:
  1. Note the entities and tiles.
  2. Fill and submit the pop-up, then leave to the Dashboard without saving a wizard step.
  3. Return to the Entity list.
- Expected Result: The same businesses (same ids), the same number of cards and the same tiles; the abandoned name appears nowhere.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ENT-DEFECT-04-ABANDONED-DRAFT-LEAVES-NO-ENTITY.spec.ts`
- Notes: Manual: TC_ENT_DEFECT_04.

### TC-SE-ENT-DEFECT-05-WIZARD-BUSINESS-INFO-NO-OVERLAP — No two fields on the wizard's Business Info step overlap and every placeholder is fully visible
- Priority: Medium
- Type: Edge
- Preconditions: Signed in as the Supplier from .env (OTP 000000), entity "PRODUBAI AIRLINES - Dubai"; the account has 3 entities. Wizard opened with a browser draft only.
- Test Data: N/A
- Steps:
  1. Open the wizard's Business Info step.
  2. Measure every visible field and placeholder.
- Expected Result: No two fields overlap by more than 3 px and no placeholder is cut off.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ENT-DEFECT-05-WIZARD-BUSINESS-INFO-NO-OVERLAP.spec.ts`
- Notes: Manual: TC_ENT_DEFECT_05. The overlap seen in the manual recording does not reproduce in UAT at 1440x900.

### TC-SE-ENT-EMPTY-01-NO-ENTITIES-EMPTY-STATE — An account with no entities shows "No Entities found" with an Add Entity call to action
- Priority: Medium
- Type: Edge
- Preconditions: A supplier account with 0 entities.
- Test Data: Account with 0 entities
- Steps:
  1. Log in with that account.
  2. Open the Entity page.
- Expected Result: The page shows "No Entities found" with an Add Entity call to action; no error or broken layout.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ENT-EMPTY-01-NO-ENTITIES-EMPTY-STATE.spec.ts`
- Notes: Manual: TC_ENT_EMPTY_01. BLOCKED: needs a supplier account with 0 entities (entities cannot be deleted). fixme placeholder.

### TC-SE-ENT-MULTI-01-CARDS-ARE-INDEPENDENT — Each of the three registered entities is a separate card with its own data and no data bleeding between cards
- Priority: Medium
- Type: Edge
- Preconditions: Signed in as the Supplier from .env (OTP 000000), entity "PRODUBAI AIRLINES - Dubai"; the account has 3 entities.
- Test Data: Three entities: PRODUBAI AIRLINES (Customer ID empty), BPSP entity FCP-UAE-38, third entity FCP-ARE-000843 (AJMAN BANK, JOSH BUYERS)
- Steps:
  1. Open the Entity page.
  2. Expand all three cards.
  3. Compare identifiers, bank, buyers and stakeholders between cards.
- Expected Result: Three separate cards, each with its own data; identifiers, bank names, buyers and stakeholders of one card never appear in another.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ENT-MULTI-01-CARDS-ARE-INDEPENDENT.spec.ts`
- Notes: Manual: TC_ENT_MULTI_01.

### TC-SE-ENT-NAV-01-ENTITY-MENU-IS-ACTIVE — On the Entity page the Entity item in the left menu is highlighted as the active module
- Priority: Low
- Type: Positive
- Preconditions: Signed in as the Supplier from .env (OTP 000000), entity "PRODUBAI AIRLINES - Dubai"; the account has 3 entities.
- Test Data: N/A
- Steps:
  1. Open the Entity page (/entity).
  2. Look at the left menu.
- Expected Result: Exactly one menu item is active, it is "Entity", and Dashboard is not active.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ENT-NAV-01-ENTITY-MENU-IS-ACTIVE.spec.ts`
- Notes: Manual: TC_ENT_NAV_01.

### TC-SE-ENT-STATS-01-SUMMARY-TILES-MATCH-CARDS — Total Businesses, Approved and Pending PSP tiles match the entity cards and their statuses
- Priority: High
- Type: Positive
- Preconditions: Signed in as the Supplier from .env (OTP 000000), entity "PRODUBAI AIRLINES - Dubai"; the account has 3 entities.
- Test Data: Tiles: Total Businesses 3, Approved 2, Pending PSP (shows 2). Data from GET /auth/users/businesses.
- Steps:
  1. Open the Entity page and read the three tiles.
  2. Count the entity cards and the cards showing the APPROVED badge.
  3. Count the businesses the API returned that are not PSP verified.
- Expected Result: Total Businesses = number of cards (3); Approved = cards with the APPROVED badge (2); Pending PSP = entities that are not PSP verified (1).
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ENT-STATS-01-SUMMARY-TILES-MATCH-CARDS.spec.ts`
- Notes: Manual: TC_ENT_STATS_01. KNOWN DEFECT in UAT: Pending PSP shows 2 while only one entity is not PSP verified. The rule behind this tile is unconfirmed with the BA (see KI-SE-001).

### TC-SE-ENT-STATS-02-ZERO-ENTITIES-STATS-BAR-STABLE — With zero entities the stats bar shows zeros (or is hidden) without errors, consistent with the empty state
- Priority: Low
- Type: Edge
- Preconditions: A supplier account with 0 entities.
- Test Data: Total Businesses: 0
- Steps:
  1. Open the Entity page for an account with no entities.
- Expected Result: The stats bar shows zeros (or is hidden) with no error, consistent with the "No Entities found" empty state.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ENT-STATS-02-ZERO-ENTITIES-STATS-BAR-STABLE.spec.ts`
- Notes: Manual: TC_ENT_STATS_02. BLOCKED: the available account has 3 entities and entities cannot be deleted. fixme placeholder.

## Traceability: the 33 manual cases in scope

| Manual case | Description (short) | Scenario script | Result (run 2026-10-13T11-54-52Z) |
|---|---|---|---|
| TC_ADDENT_ADDR_01 | Enter a valid 'Business Address' | SE-ADDENT-ADDR-01-VALID-ADDRESS-ACCEPTED | Passes |
| TC_ADDENT_ADDR_02 | Negative: Leave 'Business Address' empty and attempt to submit | SE-ADDENT-ADDR-02-EMPTY-ADDRESS-REJECTED | Passes |
| TC_ADDENT_CANCEL_01 | Verify 'Cancel'/close (x) dismisses the modal without creating an entity | SE-ADDENT-CANCEL-01-CLOSE-CREATES-NO-ENTITY | Passes |
| TC_ADDENT_CITY_01 | Enter a valid 'City' | SE-ADDENT-CITY-01-VALID-CITY-ACCEPTED | Passes |
| TC_ADDENT_CITY_02 | Negative: Leave 'City' empty and attempt to submit | SE-ADDENT-CITY-02-EMPTY-CITY-REJECTED | Passes |
| TC_ADDENT_CUR_01 | Select a valid 'Currency' option | SE-ADDENT-CUR-01-VALID-CURRENCY-SELECTED | Passes |
| TC_ADDENT_CUR_02 | Negative: Leave 'Currency' unselected and attempt to submit | SE-ADDENT-CUR-02-CURRENCY-ALWAYS-SELECTED | Passes |
| TC_ADDENT_DUP_01 | Negative: Attempt to add an entity with a Business Name that already exists on the account | SE-ADDENT-DUP-01-DUPLICATE-BUSINESS-NAME-HANDLED | Passes |
| TC_ADDENT_EMAIL_01 | Enter a valid 'Business Email Address' | SE-ADDENT-EMAIL-01-VALID-BUSINESS-EMAIL-ACCEPTED | Removed 2026-10-15 (the field does not exist in the live pop-up) |
| TC_ADDENT_EMAIL_02 | Negative: Enter an invalid email format in 'Business Email Address' | SE-ADDENT-EMAIL-02-INVALID-BUSINESS-EMAIL-REJECTED | Removed 2026-10-15 (the field does not exist in the live pop-up) |
| TC_ADDENT_INJ_01 | Negative: Enter script/special-character injection in 'Business Name' | SE-ADDENT-INJ-01-SCRIPT-IN-BUSINESS-NAME-INERT | Passes |
| TC_ADDENT_NAME_01 | Enter a valid value in 'Business Name' | SE-ADDENT-NAME-01-VALID-BUSINESS-NAME-ACCEPTED | Passes |
| TC_ADDENT_NAME_02 | Negative: Leave 'Business Name' empty and attempt to submit | SE-ADDENT-NAME-02-EMPTY-BUSINESS-NAME-REJECTED | Passes |
| TC_ADDENT_OPEN_01 | Verify clicking 'Add Entity' opens the Add New Entity modal | SE-ADDENT-OPEN-01-MODAL-OPENS-WITH-FIELDS | Passes |
| TC_ENT_CARD_01 | Verify each entity card displays all expected sections | SE-ENT-CARD-01-CARD-SHOWS-ALL-SECTIONS | Passes |
| TC_ENT_CARD_02 | Verify approval-status badge reflects the entity's actual status | SE-ENT-CARD-02-BADGE-MATCHES-ACTUAL-STATUS | Fails (known defect KI-SE-002) |
| TC_ENT_CARD_03 | Verify Basic Information fields are accurate and complete | SE-ENT-CARD-03-BASIC-INFO-FIELDS-COMPLETE | Fails (known defect KI-SE-003) |
| TC_ENT_CARD_04 | Verify Verification Status section shows PSP and KYC verifier details | SE-ENT-CARD-04-VERIFICATION-STATUS-AND-CONTACTS | Passes |
| TC_ENT_CARD_05 | Verify Stakeholders section lists all stakeholders with correct share percentages | SE-ENT-CARD-05-STAKEHOLDERS-FIELDS-AND-SHARES | Passes |
| TC_ENT_CARD_06 | Verify Connected Buyers count matches the number of buyer chips shown | SE-ENT-CARD-06-CONNECTED-BUYERS-COUNT-AND-SEE-ALL | Passes |
| TC_ENT_CARD_07 | Verify Bank Account Information displays all linked accounts with correct details | SE-ENT-CARD-07-BANK-ACCOUNTS-COMPLETE | Passes |
| TC_ENT_CARD_08 | Verify Uploaded Documents section lists and allows viewing all entity documents | SE-ENT-CARD-08-UPLOADED-DOCUMENTS-LISTED-AND-OPEN | Passes |
| TC_ENT_CARD_09 | Negative: Verify a document that fails to load shows a graceful error, not a broken link | SE-ENT-CARD-09-BROKEN-DOCUMENT-SHOWS-GRACEFUL-ERROR | Fails (known defect KI-SE-004) |
| TC_ENT_DEFECT_01 | Verify submitting the Add New Entity modal adds the entity directly without leaving the Entity page | SE-ENT-DEFECT-01-SUBMIT-ADDS-ENTITY-ON-LIST | Fails (known defect KI-SE-005) |
| TC_ENT_DEFECT_02 | Verify data entered in the Add Entity modal is correctly and completely carried over if the Onboarding Wizard  | SE-ENT-DEFECT-02-ENTERED-DATA-CARRIED-INTO-WIZARD | Passes |
| TC_ENT_DEFECT_03 | Verify the Onboarding Wizard stepper does not show multiple steps as simultaneously complete when opened via t | SE-ENT-DEFECT-03-STEPPER-SHOWS-ONE-CURRENT-STEP | Passes |
| TC_ENT_DEFECT_04 | Verify no duplicate or orphaned entity/draft record is created if the user abandons the Onboarding Wizard reac | SE-ENT-DEFECT-04-ABANDONED-DRAFT-LEAVES-NO-ENTITY | Passes |
| TC_ENT_DEFECT_05 | Verify layout/label overlap issue on the Business Info step reached via this defect is reproducible and docume | SE-ENT-DEFECT-05-WIZARD-BUSINESS-INFO-NO-OVERLAP | Passes |
| TC_ENT_EMPTY_01 | Verify empty state when no entities are registered | SE-ENT-EMPTY-01-NO-ENTITIES-EMPTY-STATE | Blocked |
| TC_ENT_MULTI_01 | Verify multiple registered entities are each shown as separate, independent cards | SE-ENT-MULTI-01-CARDS-ARE-INDEPENDENT | Passes |
| TC_ENT_NAV_01 | Verify 'Entity' menu item is highlighted/active while on this page | SE-ENT-NAV-01-ENTITY-MENU-IS-ACTIVE | Passes |
| TC_ENT_STATS_01 | Verify summary stats bar shows correct counts | SE-ENT-STATS-01-SUMMARY-TILES-MATCH-CARDS | Fails (known defect KI-SE-001) |
| TC_ENT_STATS_02 | Negative: Verify stats bar does not break when Total Businesses is 0 | SE-ENT-STATS-02-ZERO-ENTITIES-STATS-BAR-STABLE | Blocked |

## Onboarding wizard cases (255)

These are the manual cases from the "Supplier Entity" tab that cover the onboarding wizard of a new entity. Each has one script (`SE-WIZ-*`) in `source/web/chrome/specs/Supplier Entity/`, and the manual ID is kept in each Notes line. Together with the 33 cases above this gives all 288 manual cases on the tab.

### Section: Business Details - Business Info

### TC-SE-WIZ-BIZ-NAME-01-VALID-BUSINESS-NAME-ACCEPTED — A valid Business Name is accepted with no validation error
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Organisation Name: Rehan Airlines
- Steps:
  1. Navigate to the step containing 'Organisation Name'
  2. Enter a valid value
  3. Proceed / Save
- Expected Result: Value is accepted; no validation error is shown for 'Organisation Name'
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-NAME-01-VALID-BUSINESS-NAME-ACCEPTED.spec.ts`
- Notes: Manual: TC_BIZ_NAME_01.

### TC-SE-WIZ-BIZ-NAME-02-EMPTY-BUSINESS-NAME-REJECTED — An empty Business Name shows a \
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Organisation Name: (empty)
- Steps:
  1. Leave 'Organisation Name' field empty
  2. Click 'Save and Proceed'
- Expected Result: Inline validation error shown: 'Organisation Name is required'; user cannot proceed to the next step
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-NAME-02-EMPTY-BUSINESS-NAME-REJECTED.spec.ts`
- Notes: Manual: TC_BIZ_NAME_02.

### TC-SE-WIZ-BIZ-NAME-03-SCRIPT-IN-BUSINESS-NAME-INERT — A script in Business Name runs nothing and is never rendered as markup (it is stripped or rejected)
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Organisation Name: <script>alert(1)</script>
- Steps:
  1. Enter a script/SQL injection payload in 'Organisation Name'
  2. Attempt to proceed
- Expected Result: Input is sanitized/rejected as invalid; no script executes; no unhandled server error is exposed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-NAME-03-SCRIPT-IN-BUSINESS-NAME-INERT.spec.ts`
- Notes: Manual: TC_BIZ_NAME_03.

### TC-SE-WIZ-BIZ-NAME-04-BUSINESS-NAME-MAX-LENGTH-ENFORCED — Business Name cannot be longer than its limit of 100 characters
- Priority: Low
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Organisation Name: 300+ character string
- Steps:
  1. Enter an excessively long value (e.g., 300+ characters) in 'Organisation Name'
  2. Attempt to proceed
- Expected Result: Field enforces a sensible maximum length; validation error shown or input blocked beyond the limit
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-NAME-04-BUSINESS-NAME-MAX-LENGTH-ENFORCED.spec.ts`
- Notes: Manual: TC_BIZ_NAME_04. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording)

### TC-SE-WIZ-BIZ-TRADE-01-VALID-COMMERCIAL-LICENSE-NUMBER-ACCEPTED — A valid Commercial License Number is accepted with no validation error
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Trade/RE Reference Number: RE7437853878348
- Steps:
  1. Navigate to the step containing 'Trade/RE Reference Number'
  2. Enter a valid value matching the expected format
  3. Proceed / Save
- Expected Result: Value is accepted; no validation error is shown for 'Trade/RE Reference Number'
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-TRADE-01-VALID-COMMERCIAL-LICENSE-NUMBER-ACCEPTED.spec.ts`
- Notes: Manual: TC_BIZ_TRADE_01.

### TC-SE-WIZ-BIZ-TRADE-02-EMPTY-COMMERCIAL-LICENSE-NUMBER-REJECTED — An empty Commercial License Number shows a \
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Trade/RE Reference Number: (empty)
- Steps:
  1. Leave 'Trade/RE Reference Number' field empty
  2. Click 'Save and Proceed'
- Expected Result: Inline validation error shown: 'Trade/RE Reference Number is required'; user cannot proceed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-TRADE-02-EMPTY-COMMERCIAL-LICENSE-NUMBER-REJECTED.spec.ts`
- Notes: Manual: TC_BIZ_TRADE_02.

### TC-SE-WIZ-BIZ-TRADE-03-INVALID-COMMERCIAL-LICENSE-NUMBER-REJECTED — An invalid Commercial License Number (RE@#$123) is rejected with a message and the step cannot be completed
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Trade/RE Reference Number: RE@#$123
- Steps:
  1. Enter a value that does not match the expected format for 'Trade/RE Reference Number' (e.g., RE@#$123)
  2. Attempt to proceed
- Expected Result: Validation error shown indicating the expected format for 'Trade/RE Reference Number'; user cannot proceed with invalid input
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-TRADE-03-INVALID-COMMERCIAL-LICENSE-NUMBER-REJECTED.spec.ts`
- Notes: Manual: TC_BIZ_TRADE_03. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording)

### TC-SE-WIZ-BIZ-TRADE-04-DUPLICATE-COMMERCIAL-LICENSE-NUMBER-REJECTED — A Commercial License Number that is already used is rejected (needs a real save)
- Priority: Low
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Trade/RE Reference Number: duplicate value
- Steps:
  1. Enter a value for 'Trade/RE Reference Number' that is already registered/used elsewhere in the system
  2. Attempt to proceed
- Expected Result: Validation error shown if uniqueness is enforced for this field; otherwise value is accepted normally
- Automation script path: `source/web/chrome/specs/Supplier Entity/Not Executed/SE-WIZ-BIZ-TRADE-04-DUPLICATE-COMMERCIAL-LICENSE-NUMBER-REJECTED.spec.ts`
- Notes: Manual: TC_BIZ_TRADE_04. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording) Blocked placeholder.

### TC-SE-WIZ-BIZ-TRN-01-VALID-TRN-ACCEPTED — A valid TRN is accepted with no validation error
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Tax Registration Number (TRN): REH93949234
- Steps:
  1. Navigate to the step containing 'Tax Registration Number (TRN)'
  2. Enter a valid value matching the expected format
  3. Proceed / Save
- Expected Result: Value is accepted; no validation error is shown for 'Tax Registration Number (TRN)'
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-TRN-01-VALID-TRN-ACCEPTED.spec.ts`
- Notes: Manual: TC_BIZ_TRN_01.

### TC-SE-WIZ-BIZ-TRN-02-EMPTY-TRN-REJECTED — An empty TRN shows a \
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Tax Registration Number (TRN): (empty)
- Steps:
  1. Leave 'Tax Registration Number (TRN)' field empty
  2. Click 'Save and Proceed'
- Expected Result: Inline validation error shown: 'Tax Registration Number (TRN) is required'; user cannot proceed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-TRN-02-EMPTY-TRN-REJECTED.spec.ts`
- Notes: Manual: TC_BIZ_TRN_02.

### TC-SE-WIZ-BIZ-TRN-03-INVALID-TRN-REJECTED — An invalid TRN (REH939) is rejected with a message and the step cannot be completed
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Tax Registration Number (TRN): REH939
- Steps:
  1. Enter a value that does not match the expected format for 'Tax Registration Number (TRN)' (e.g., REH939)
  2. Attempt to proceed
- Expected Result: Validation error shown indicating the expected format for 'Tax Registration Number (TRN)'; user cannot proceed with invalid input
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-TRN-03-INVALID-TRN-REJECTED.spec.ts`
- Notes: Manual: TC_BIZ_TRN_03. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording)

### TC-SE-WIZ-BIZ-TRN-04-DUPLICATE-TRN-REJECTED — A TRN that is already used is rejected (needs a real save)
- Priority: Low
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Tax Registration Number (TRN): duplicate value
- Steps:
  1. Enter a value for 'Tax Registration Number (TRN)' that is already registered/used elsewhere in the system
  2. Attempt to proceed
- Expected Result: Validation error shown if uniqueness is enforced for this field; otherwise value is accepted normally
- Automation script path: `source/web/chrome/specs/Supplier Entity/Not Executed/SE-WIZ-BIZ-TRN-04-DUPLICATE-TRN-REJECTED.spec.ts`
- Notes: Manual: TC_BIZ_TRN_04. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording) Blocked placeholder.

### TC-SE-WIZ-BIZ-ADDR1-01-VALID-ADDRESS-LINE-1-ACCEPTED — A valid Address Line 1 is accepted with no validation error
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Address Line 1: PO-47 Street, Haba Mall, 5th floor
- Steps:
  1. Navigate to the step containing 'Address Line 1'
  2. Enter a valid value
  3. Proceed / Save
- Expected Result: Value is accepted; no validation error is shown for 'Address Line 1'
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-ADDR1-01-VALID-ADDRESS-LINE-1-ACCEPTED.spec.ts`
- Notes: Manual: TC_BIZ_ADDR1_01.

### TC-SE-WIZ-BIZ-ADDR1-02-EMPTY-ADDRESS-LINE-1-REJECTED — An empty Address Line 1 shows a \
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Address Line 1: (empty)
- Steps:
  1. Leave 'Address Line 1' field empty
  2. Click 'Save and Proceed'
- Expected Result: Inline validation error shown: 'Address Line 1 is required'; user cannot proceed to the next step
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-ADDR1-02-EMPTY-ADDRESS-LINE-1-REJECTED.spec.ts`
- Notes: Manual: TC_BIZ_ADDR1_02.

### TC-SE-WIZ-BIZ-ADDR1-03-SCRIPT-IN-ADDRESS-LINE-1-INERT — A script in Address Line 1 runs nothing and is never rendered as markup (it is stripped or rejected)
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Address Line 1: <script>alert(1)</script>
- Steps:
  1. Enter a script/SQL injection payload in 'Address Line 1'
  2. Attempt to proceed
- Expected Result: Input is sanitized/rejected as invalid; no script executes; no unhandled server error is exposed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-ADDR1-03-SCRIPT-IN-ADDRESS-LINE-1-INERT.spec.ts`
- Notes: Manual: TC_BIZ_ADDR1_03.

### TC-SE-WIZ-BIZ-ADDR1-04-ADDRESS-LINE-1-MAX-LENGTH-ENFORCED — Address Line 1 cannot be longer than its limit of 150 characters
- Priority: Low
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Address Line 1: 300+ character string
- Steps:
  1. Enter an excessively long value (e.g., 300+ characters) in 'Address Line 1'
  2. Attempt to proceed
- Expected Result: Field enforces a sensible maximum length; validation error shown or input blocked beyond the limit
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-ADDR1-04-ADDRESS-LINE-1-MAX-LENGTH-ENFORCED.spec.ts`
- Notes: Manual: TC_BIZ_ADDR1_04. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording)

### TC-SE-WIZ-BIZ-ADDR2-01-VALID-ADDRESS-LINE-2-ACCEPTED — A valid Address Line 2 is accepted with no validation error
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Address Line 2: Near Al Barsha
- Steps:
  1. Navigate to the step containing 'Address Line 2'
  2. Enter a valid value
  3. Proceed / Save
- Expected Result: Value is accepted; no validation error is shown for 'Address Line 2'
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-ADDR2-01-VALID-ADDRESS-LINE-2-ACCEPTED.spec.ts`
- Notes: Manual: TC_BIZ_ADDR2_01.

### TC-SE-WIZ-BIZ-ADDR2-03-SCRIPT-IN-ADDRESS-LINE-2-INERT — A script in Address Line 2 runs nothing and is never rendered as markup (it is stripped or rejected)
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Address Line 2: <script>alert(1)</script>
- Steps:
  1. Enter a script/SQL injection payload in 'Address Line 2'
  2. Attempt to proceed
- Expected Result: Input is sanitized/rejected as invalid; no script executes; no unhandled server error is exposed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-ADDR2-03-SCRIPT-IN-ADDRESS-LINE-2-INERT.spec.ts`
- Notes: Manual: TC_BIZ_ADDR2_03.

### TC-SE-WIZ-BIZ-ADDR2-04-ADDRESS-LINE-2-MAX-LENGTH-ENFORCED — Address Line 2 cannot be longer than its limit of 150 characters
- Priority: Low
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Address Line 2: 300+ character string
- Steps:
  1. Enter an excessively long value (e.g., 300+ characters) in 'Address Line 2'
  2. Attempt to proceed
- Expected Result: Field enforces a sensible maximum length; validation error shown or input blocked beyond the limit
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-ADDR2-04-ADDRESS-LINE-2-MAX-LENGTH-ENFORCED.spec.ts`
- Notes: Manual: TC_BIZ_ADDR2_04. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording)

### TC-SE-WIZ-BIZ-CITY-01-VALID-CITY-ACCEPTED — A valid City is accepted with no validation error
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: City: Dubai
- Steps:
  1. Navigate to the step containing 'City'
  2. Enter a valid value
  3. Proceed / Save
- Expected Result: Value is accepted; no validation error is shown for 'City'
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-CITY-01-VALID-CITY-ACCEPTED.spec.ts`
- Notes: Manual: TC_BIZ_CITY_01.

### TC-SE-WIZ-BIZ-CITY-02-EMPTY-CITY-REJECTED — An empty City shows a \
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: City: (empty)
- Steps:
  1. Leave 'City' field empty
  2. Click 'Save and Proceed'
- Expected Result: Inline validation error shown: 'City is required'; user cannot proceed to the next step
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-CITY-02-EMPTY-CITY-REJECTED.spec.ts`
- Notes: Manual: TC_BIZ_CITY_02.

### TC-SE-WIZ-BIZ-CITY-03-SCRIPT-IN-CITY-INERT — A script in City runs nothing and is never rendered as markup (it is stripped or rejected)
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: City: <script>alert(1)</script>
- Steps:
  1. Enter a script/SQL injection payload in 'City'
  2. Attempt to proceed
- Expected Result: Input is sanitized/rejected as invalid; no script executes; no unhandled server error is exposed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-CITY-03-SCRIPT-IN-CITY-INERT.spec.ts`
- Notes: Manual: TC_BIZ_CITY_03.

### TC-SE-WIZ-BIZ-CITY-04-CITY-MAX-LENGTH-ENFORCED — City cannot be longer than its limit of 100 characters
- Priority: Low
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: City: 300+ character string
- Steps:
  1. Enter an excessively long value (e.g., 300+ characters) in 'City'
  2. Attempt to proceed
- Expected Result: Field enforces a sensible maximum length; validation error shown or input blocked beyond the limit
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-CITY-04-CITY-MAX-LENGTH-ENFORCED.spec.ts`
- Notes: Manual: TC_BIZ_CITY_04. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording)

### TC-SE-WIZ-BIZ-ZIP-01-VALID-ZIP-CODE-ACCEPTED — A valid ZIP Code is accepted with no validation error
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: ZIP Code / Area Code: 687376
- Steps:
  1. Navigate to the step containing 'ZIP Code / Area Code'
  2. Enter a valid value matching the expected format
  3. Proceed / Save
- Expected Result: Value is accepted; no validation error is shown for 'ZIP Code / Area Code'
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-ZIP-01-VALID-ZIP-CODE-ACCEPTED.spec.ts`
- Notes: Manual: TC_BIZ_ZIP_01.

### TC-SE-WIZ-BIZ-ZIP-02-EMPTY-ZIP-CODE-REJECTED — An empty ZIP Code shows a \
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: ZIP Code / Area Code: (empty)
- Steps:
  1. Leave 'ZIP Code / Area Code' field empty
  2. Click 'Save and Proceed'
- Expected Result: Inline validation error shown: 'ZIP Code / Area Code is required'; user cannot proceed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-ZIP-02-EMPTY-ZIP-CODE-REJECTED.spec.ts`
- Notes: Manual: TC_BIZ_ZIP_02.

### TC-SE-WIZ-BIZ-ZIP-03-INVALID-ZIP-CODE-REJECTED — An invalid ZIP Code (AB!!) is rejected with a message and the step cannot be completed
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: ZIP Code / Area Code: AB!!
- Steps:
  1. Enter a value that does not match the expected format for 'ZIP Code / Area Code' (e.g., AB!!)
  2. Attempt to proceed
- Expected Result: Validation error shown indicating the expected format for 'ZIP Code / Area Code'; user cannot proceed with invalid input
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-ZIP-03-INVALID-ZIP-CODE-REJECTED.spec.ts`
- Notes: Manual: TC_BIZ_ZIP_03. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording)

### TC-SE-WIZ-BIZ-ZIP-04-DUPLICATE-ZIP-CODE-REJECTED — A ZIP Code that is already used is rejected (needs a real save)
- Priority: Low
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: ZIP Code / Area Code: duplicate value
- Steps:
  1. Enter a value for 'ZIP Code / Area Code' that is already registered/used elsewhere in the system
  2. Attempt to proceed
- Expected Result: Validation error shown if uniqueness is enforced for this field; otherwise value is accepted normally
- Automation script path: `source/web/chrome/specs/Supplier Entity/Not Executed/SE-WIZ-BIZ-ZIP-04-DUPLICATE-ZIP-CODE-REJECTED.spec.ts`
- Notes: Manual: TC_BIZ_ZIP_04. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording) Blocked placeholder.

### TC-SE-WIZ-BIZ-COUNTRY-02-COUNTRY-ALWAYS-SELECTED — Country always has a value (United Arab Emirates, read-only), so it can never be left unselected
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Country: (unselected)
- Steps:
  1. Leave 'Country' at its default/placeholder state
  2. Click 'Save and Proceed'
- Expected Result: Inline validation error shown: 'Country is required'; user cannot proceed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-COUNTRY-02-COUNTRY-ALWAYS-SELECTED.spec.ts`
- Notes: Manual: TC_BIZ_COUNTRY_02.

### TC-SE-WIZ-BIZ-COUNTRY-03-COUNTRY-IS-A-FIXED-VALUE — Country is a fixed read-only value, not a list, so there are no options to compare
- Priority: Low
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Country: full option list
- Steps:
  1. Click the 'Country' dropdown
  2. Review the full list of available options
- Expected Result: All expected options are present, correctly spelled, and in a logical order (e.g., alphabetical)
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-COUNTRY-03-COUNTRY-IS-A-FIXED-VALUE.spec.ts`
- Notes: Manual: TC_BIZ_COUNTRY_03. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording)

### TC-SE-WIZ-BIZ-MOBILE-01-VALID-MOBILE-NUMBER-ACCEPTED — A valid Mobile Number is accepted with no validation error
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Mobile Number: +971 666464566
- Steps:
  1. Select the correct country code
  2. Enter a valid mobile number
  3. Proceed / Save
- Expected Result: Value is accepted; no validation error is shown
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-MOBILE-01-VALID-MOBILE-NUMBER-ACCEPTED.spec.ts`
- Notes: Manual: TC_BIZ_MOBILE_01.

### TC-SE-WIZ-BIZ-MOBILE-02-EMPTY-MOBILE-NUMBER-REJECTED — An empty Mobile Number shows a \
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Mobile Number: (empty)
- Steps:
  1. Leave 'Mobile Number' empty
  2. Click 'Save and Proceed'
- Expected Result: Inline validation error shown: 'Mobile Number is required'; user cannot proceed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-MOBILE-02-EMPTY-MOBILE-NUMBER-REJECTED.spec.ts`
- Notes: Manual: TC_BIZ_MOBILE_02.

### TC-SE-WIZ-BIZ-MOBILE-03-INVALID-MOBILE-NUMBER-REJECTED — An invalid Mobile Number (123 / 37845abc4) is rejected with a message and the step cannot be completed
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Mobile Number: 123 or 37845abc4
- Steps:
  1. Enter a number that is too short, too long, or contains letters
  2. Attempt to proceed
- Expected Result: Validation error shown for the mobile number field; user cannot proceed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-MOBILE-03-INVALID-MOBILE-NUMBER-REJECTED.spec.ts`
- Notes: Manual: TC_BIZ_MOBILE_03.

### TC-SE-WIZ-BIZ-VAT-01-VALID-VAT-REGISTRATION-NUMBER-ACCEPTED — A valid VAT Registration Number is accepted with no validation error
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: VAT Registration Number: RE9838948932948
- Steps:
  1. Navigate to the step containing 'VAT Registration Number'
  2. Enter a valid value matching the expected format
  3. Proceed / Save
- Expected Result: Value is accepted; no validation error is shown for 'VAT Registration Number'
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-VAT-01-VALID-VAT-REGISTRATION-NUMBER-ACCEPTED.spec.ts`
- Notes: Manual: TC_BIZ_VAT_01.

### TC-SE-WIZ-BIZ-VAT-02-EMPTY-VAT-REGISTRATION-NUMBER-REJECTED — An empty VAT Registration Number shows a \
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: VAT Registration Number: (empty)
- Steps:
  1. Leave 'VAT Registration Number' field empty
  2. Click 'Save and Proceed'
- Expected Result: Inline validation error shown: 'VAT Registration Number is required'; user cannot proceed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-VAT-02-EMPTY-VAT-REGISTRATION-NUMBER-REJECTED.spec.ts`
- Notes: Manual: TC_BIZ_VAT_02.

### TC-SE-WIZ-BIZ-VAT-03-INVALID-VAT-REGISTRATION-NUMBER-REJECTED — An invalid VAT Registration Number (VAT##123) is rejected with a message and the step cannot be completed
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: VAT Registration Number: VAT##123
- Steps:
  1. Enter a value that does not match the expected format for 'VAT Registration Number' (e.g., VAT##123)
  2. Attempt to proceed
- Expected Result: Validation error shown indicating the expected format for 'VAT Registration Number'; user cannot proceed with invalid input
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-VAT-03-INVALID-VAT-REGISTRATION-NUMBER-REJECTED.spec.ts`
- Notes: Manual: TC_BIZ_VAT_03. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording)

### TC-SE-WIZ-BIZ-VAT-04-DUPLICATE-VAT-REGISTRATION-NUMBER-REJECTED — A VAT Registration Number that is already used is rejected (needs a real save)
- Priority: Low
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: VAT Registration Number: duplicate value
- Steps:
  1. Enter a value for 'VAT Registration Number' that is already registered/used elsewhere in the system
  2. Attempt to proceed
- Expected Result: Validation error shown if uniqueness is enforced for this field; otherwise value is accepted normally
- Automation script path: `source/web/chrome/specs/Supplier Entity/Not Executed/SE-WIZ-BIZ-VAT-04-DUPLICATE-VAT-REGISTRATION-NUMBER-REJECTED.spec.ts`
- Notes: Manual: TC_BIZ_VAT_04. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording) Blocked placeholder.

### TC-SE-WIZ-BIZ-WEB-01-VALID-WEBSITE-ADDRESS-ACCEPTED — A valid Website Address is accepted with no validation error
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Website Address: www.rehanairlines.com
- Steps:
  1. Navigate to the step containing 'Website Address'
  2. Enter a valid website URL
  3. Proceed / Save
- Expected Result: Value is accepted; no validation error is shown
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-WEB-01-VALID-WEBSITE-ADDRESS-ACCEPTED.spec.ts`
- Notes: Manual: TC_BIZ_WEB_01.

### TC-SE-WIZ-BIZ-WEB-02-EMPTY-WEBSITE-ADDRESS-REJECTED — An empty Website Address shows a \
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Website Address: (empty)
- Steps:
  1. Leave 'Website Address' empty
  2. Click 'Save and Proceed'
- Expected Result: Inline validation error shown: 'Website Address is required'; user cannot proceed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-WEB-02-EMPTY-WEBSITE-ADDRESS-REJECTED.spec.ts`
- Notes: Manual: TC_BIZ_WEB_02.

### TC-SE-WIZ-BIZ-WEB-03-INVALID-WEBSITE-ADDRESS-REJECTED — An invalid Website Address (wwrehanairlines) is rejected with a message and the step cannot be completed
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Website Address: wwrehanairlines
- Steps:
  1. Enter a malformed URL (e.g., 'wwrehanairlines', 'htp://site')
  2. Attempt to proceed
- Expected Result: Validation error shown: 'Enter a valid website address'; user cannot proceed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-WEB-03-INVALID-WEBSITE-ADDRESS-REJECTED.spec.ts`
- Notes: Manual: TC_BIZ_WEB_03.

### TC-SE-WIZ-BIZ-ESTAB-01-VALID-ESTABLISHMENT-TYPE-ACCEPTED — A valid Establishment Type is accepted with no validation error
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Establishment Type: Private Limited Company
- Steps:
  1. Click the 'Establishment Type' dropdown
  2. Select a valid option
  3. Proceed / Save
- Expected Result: Selected value is accepted and retained; no validation error is shown
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-ESTAB-01-VALID-ESTABLISHMENT-TYPE-ACCEPTED.spec.ts`
- Notes: Manual: TC_BIZ_ESTAB_01.

### TC-SE-WIZ-BIZ-ESTAB-02-EMPTY-ESTABLISHMENT-TYPE-REJECTED — An empty Establishment Type shows a \
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Establishment Type: (unselected)
- Steps:
  1. Leave 'Establishment Type' at its default/placeholder state
  2. Click 'Save and Proceed'
- Expected Result: Inline validation error shown: 'Establishment Type is required'; user cannot proceed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-ESTAB-02-EMPTY-ESTABLISHMENT-TYPE-REJECTED.spec.ts`
- Notes: Manual: TC_BIZ_ESTAB_02.

### TC-SE-WIZ-BIZ-ESTAB-03-ESTABLISHMENT-TYPE-OPTIONS-COMPLETE — Establishment Type offers its complete list of options with no duplicates or blanks
- Priority: Low
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Establishment Type: full option list
- Steps:
  1. Click the 'Establishment Type' dropdown
  2. Review the full list of available options
- Expected Result: All expected options are present, correctly spelled, and in a logical order (e.g., alphabetical)
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-ESTAB-03-ESTABLISHMENT-TYPE-OPTIONS-COMPLETE.spec.ts`
- Notes: Manual: TC_BIZ_ESTAB_03. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording)

### TC-SE-WIZ-BIZ-YEARS-01-VALID-YEARS-IN-BUSINESS-ACCEPTED — A valid Years in Business is accepted with no validation error
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Years in Business: 8
- Steps:
  1. Navigate to the step containing 'Years in Business'
  2. Enter a valid positive numeric value
  3. Proceed / Save
- Expected Result: Value is accepted; no validation error is shown for 'Years in Business'
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-YEARS-01-VALID-YEARS-IN-BUSINESS-ACCEPTED.spec.ts`
- Notes: Manual: TC_BIZ_YEARS_01.

### TC-SE-WIZ-BIZ-YEARS-02-EMPTY-YEARS-IN-BUSINESS-REJECTED — An empty Years in Business shows a \
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Years in Business: (empty)
- Steps:
  1. Leave 'Years in Business' field empty
  2. Click 'Save and Proceed'
- Expected Result: Inline validation error shown: 'Years in Business is required'; user cannot proceed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-YEARS-02-EMPTY-YEARS-IN-BUSINESS-REJECTED.spec.ts`
- Notes: Manual: TC_BIZ_YEARS_02.

### TC-SE-WIZ-BIZ-YEARS-03-NEGATIVE-OR-ZERO-YEARS-IN-BUSINESS-REJECTED — A negative or zero Years in Business (-5 / 0) is rejected with a message and the step cannot be completed
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Years in Business: -5 or 0
- Steps:
  1. Enter '0' or a negative number in 'Years in Business'
  2. Attempt to proceed
- Expected Result: Validation error shown indicating the value must be greater than zero; user cannot proceed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-YEARS-03-NEGATIVE-OR-ZERO-YEARS-IN-BUSINESS-REJECTED.spec.ts`
- Notes: Manual: TC_BIZ_YEARS_03. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording)

### TC-SE-WIZ-BIZ-YEARS-04-NON-NUMERIC-YEARS-IN-BUSINESS-REJECTED — Letters in Years in Business are not accepted
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Years in Business: abc
- Steps:
  1. Enter letters/special characters in 'Years in Business' (e.g., 'abc', '12@3')
  2. Attempt to proceed
- Expected Result: Field rejects non-numeric input; validation error shown or characters are not accepted at all
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-YEARS-04-NON-NUMERIC-YEARS-IN-BUSINESS-REJECTED.spec.ts`
- Notes: Manual: TC_BIZ_YEARS_04.

### TC-SE-WIZ-BIZ-NATURE-01-VALID-NATURE-OF-BUSINESS-ACCEPTED — A valid Nature of Business is accepted with no validation error
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Nature of Business: Airline / Air Cargo Services
- Steps:
  1. Navigate to the step containing 'Nature of Business'
  2. Enter a valid value
  3. Proceed / Save
- Expected Result: Value is accepted; no validation error is shown for 'Nature of Business'
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-NATURE-01-VALID-NATURE-OF-BUSINESS-ACCEPTED.spec.ts`
- Notes: Manual: TC_BIZ_NATURE_01.

### TC-SE-WIZ-BIZ-NATURE-02-EMPTY-NATURE-OF-BUSINESS-REJECTED — An empty Nature of Business shows a \
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Nature of Business: (empty)
- Steps:
  1. Leave 'Nature of Business' field empty
  2. Click 'Save and Proceed'
- Expected Result: Inline validation error shown: 'Nature of Business is required'; user cannot proceed to the next step
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-NATURE-02-EMPTY-NATURE-OF-BUSINESS-REJECTED.spec.ts`
- Notes: Manual: TC_BIZ_NATURE_02.

### TC-SE-WIZ-BIZ-NATURE-03-SCRIPT-IN-NATURE-OF-BUSINESS-INERT — A script in Nature of Business runs nothing and is never rendered as markup (it is stripped or rejected)
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Nature of Business: <script>alert(1)</script>
- Steps:
  1. Enter a script/SQL injection payload in 'Nature of Business'
  2. Attempt to proceed
- Expected Result: Input is sanitized/rejected as invalid; no script executes; no unhandled server error is exposed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-NATURE-03-SCRIPT-IN-NATURE-OF-BUSINESS-INERT.spec.ts`
- Notes: Manual: TC_BIZ_NATURE_03.

### TC-SE-WIZ-BIZ-NATURE-04-NATURE-OF-BUSINESS-MAX-LENGTH-ENFORCED — Nature of Business cannot be longer than its limit of 100 characters
- Priority: Low
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Nature of Business: 300+ character string
- Steps:
  1. Enter an excessively long value (e.g., 300+ characters) in 'Nature of Business'
  2. Attempt to proceed
- Expected Result: Field enforces a sensible maximum length; validation error shown or input blocked beyond the limit
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-NATURE-04-NATURE-OF-BUSINESS-MAX-LENGTH-ENFORCED.spec.ts`
- Notes: Manual: TC_BIZ_NATURE_04. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording)

### TC-SE-WIZ-BIZ-ANNUAL-01-VALID-ANNUAL-PROJECTED-VOLUME-ACCEPTED — A valid Annual Projected Volume is accepted with no validation error
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Annual Projected Volume: AED 50,000
- Steps:
  1. Select a currency in the 'Annual Projected Volume' currency dropdown
  2. Enter a valid positive amount
  3. Proceed / Save
- Expected Result: Value and currency are accepted; no validation error is shown
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-ANNUAL-01-VALID-ANNUAL-PROJECTED-VOLUME-ACCEPTED.spec.ts`
- Notes: Manual: TC_BIZ_ANNUAL_01.

### TC-SE-WIZ-BIZ-ANNUAL-02-EMPTY-ANNUAL-PROJECTED-VOLUME-REJECTED — An empty Annual Projected Volume shows a \
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Annual Projected Volume: (empty)
- Steps:
  1. Leave the 'Annual Projected Volume' amount field empty
  2. Click 'Save and Proceed'
- Expected Result: Inline validation error shown: 'Annual Projected Volume is required'; user cannot proceed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-ANNUAL-02-EMPTY-ANNUAL-PROJECTED-VOLUME-REJECTED.spec.ts`
- Notes: Manual: TC_BIZ_ANNUAL_02.

### TC-SE-WIZ-BIZ-ANNUAL-03-NEGATIVE-OR-ZERO-ANNUAL-PROJECTED-VOLUME-REJECTED — A negative or zero Annual Projected Volume (-1000 / 0) is rejected with a message and the step cannot be completed
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Annual Projected Volume: -1000 or 0
- Steps:
  1. Enter '0' or a negative number as the 'Annual Projected Volume' amount
  2. Attempt to proceed
- Expected Result: Validation error shown indicating the amount must be greater than zero; user cannot proceed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-ANNUAL-03-NEGATIVE-OR-ZERO-ANNUAL-PROJECTED-VOLUME-REJECTED.spec.ts`
- Notes: Manual: TC_BIZ_ANNUAL_03. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording)

### TC-SE-WIZ-BIZ-ANNUAL-04-ANNUAL-PROJECTED-VOLUME-CURRENCY-ALWAYS-SELECTED — The currency of Annual Projected Volume is always selected (AED), so it can never be left unselected
- Priority: Low
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Annual Projected Volume: amount entered, currency unselected
- Steps:
  1. Leave the currency dropdown for 'Annual Projected Volume' at a blank/placeholder state (if possible)
  2. Enter a valid amount
  3. Attempt to proceed
- Expected Result: Validation error shown requiring a currency selection; user cannot proceed without one
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-ANNUAL-04-ANNUAL-PROJECTED-VOLUME-CURRENCY-ALWAYS-SELECTED.spec.ts`
- Notes: Manual: TC_BIZ_ANNUAL_04. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording)

### TC-SE-WIZ-BIZ-MONTHVOL-01-VALID-EXPECTED-MONTHLY-TRANS-VOLUME-ACCEPTED — A valid Expected Monthly Trans Volume is accepted with no validation error
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Expected Monthly Transaction Volume: AED 50,000
- Steps:
  1. Select a currency in the 'Expected Monthly Transaction Volume' currency dropdown
  2. Enter a valid positive amount
  3. Proceed / Save
- Expected Result: Value and currency are accepted; no validation error is shown
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-MONTHVOL-01-VALID-EXPECTED-MONTHLY-TRANS-VOLUME-ACCEPTED.spec.ts`
- Notes: Manual: TC_BIZ_MONTHVOL_01.

### TC-SE-WIZ-BIZ-MONTHVOL-02-EMPTY-EXPECTED-MONTHLY-TRANS-VOLUME-REJECTED — An empty Expected Monthly Trans Volume shows a \
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Expected Monthly Transaction Volume: (empty)
- Steps:
  1. Leave the 'Expected Monthly Transaction Volume' amount field empty
  2. Click 'Save and Proceed'
- Expected Result: Inline validation error shown: 'Expected Monthly Transaction Volume is required'; user cannot proceed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-MONTHVOL-02-EMPTY-EXPECTED-MONTHLY-TRANS-VOLUME-REJECTED.spec.ts`
- Notes: Manual: TC_BIZ_MONTHVOL_02.

### TC-SE-WIZ-BIZ-MONTHVOL-03-NEGATIVE-OR-ZERO-EXPECTED-MONTHLY-TRANS-VOLUME-REJECTED — A negative or zero Expected Monthly Trans Volume (-1000 / 0) is rejected with a message and the step cannot be completed
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Expected Monthly Transaction Volume: -1000 or 0
- Steps:
  1. Enter '0' or a negative number as the 'Expected Monthly Transaction Volume' amount
  2. Attempt to proceed
- Expected Result: Validation error shown indicating the amount must be greater than zero; user cannot proceed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-MONTHVOL-03-NEGATIVE-OR-ZERO-EXPECTED-MONTHLY-TRANS-VOLUME-REJECTED.spec.ts`
- Notes: Manual: TC_BIZ_MONTHVOL_03. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording)

### TC-SE-WIZ-BIZ-MONTHVOL-04-EXPECTED-MONTHLY-TRANS-VOLUME-CURRENCY-ALWAYS-SELECTED — The currency of Expected Monthly Trans Volume is always selected (AED), so it can never be left unselected
- Priority: Low
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Expected Monthly Transaction Volume: amount entered, currency unselected
- Steps:
  1. Leave the currency dropdown for 'Expected Monthly Transaction Volume' at a blank/placeholder state (if possible)
  2. Enter a valid amount
  3. Attempt to proceed
- Expected Result: Validation error shown requiring a currency selection; user cannot proceed without one
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-MONTHVOL-04-EXPECTED-MONTHLY-TRANS-VOLUME-CURRENCY-ALWAYS-SELECTED.spec.ts`
- Notes: Manual: TC_BIZ_MONTHVOL_04. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording)

### TC-SE-WIZ-BIZ-AVGVAL-01-VALID-AVERAGE-TRANSACTION-VALUE-ACCEPTED — A valid Average Transaction Value is accepted with no validation error
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Average Transaction Value: AED 50,000
- Steps:
  1. Select a currency in the 'Average Transaction Value' currency dropdown
  2. Enter a valid positive amount
  3. Proceed / Save
- Expected Result: Value and currency are accepted; no validation error is shown
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-AVGVAL-01-VALID-AVERAGE-TRANSACTION-VALUE-ACCEPTED.spec.ts`
- Notes: Manual: TC_BIZ_AVGVAL_01.

### TC-SE-WIZ-BIZ-AVGVAL-02-EMPTY-AVERAGE-TRANSACTION-VALUE-REJECTED — An empty Average Transaction Value shows a \
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Average Transaction Value: (empty)
- Steps:
  1. Leave the 'Average Transaction Value' amount field empty
  2. Click 'Save and Proceed'
- Expected Result: Inline validation error shown: 'Average Transaction Value is required'; user cannot proceed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-AVGVAL-02-EMPTY-AVERAGE-TRANSACTION-VALUE-REJECTED.spec.ts`
- Notes: Manual: TC_BIZ_AVGVAL_02.

### TC-SE-WIZ-BIZ-AVGVAL-03-NEGATIVE-OR-ZERO-AVERAGE-TRANSACTION-VALUE-REJECTED — A negative or zero Average Transaction Value (-1000 / 0) is rejected with a message and the step cannot be completed
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Average Transaction Value: -1000 or 0
- Steps:
  1. Enter '0' or a negative number as the 'Average Transaction Value' amount
  2. Attempt to proceed
- Expected Result: Validation error shown indicating the amount must be greater than zero; user cannot proceed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-AVGVAL-03-NEGATIVE-OR-ZERO-AVERAGE-TRANSACTION-VALUE-REJECTED.spec.ts`
- Notes: Manual: TC_BIZ_AVGVAL_03. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording)

### TC-SE-WIZ-BIZ-AVGVAL-04-AVERAGE-TRANSACTION-VALUE-CURRENCY-ALWAYS-SELECTED — The currency of Average Transaction Value is always selected (AED), so it can never be left unselected
- Priority: Low
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Average Transaction Value: amount entered, currency unselected
- Steps:
  1. Leave the currency dropdown for 'Average Transaction Value' at a blank/placeholder state (if possible)
  2. Enter a valid amount
  3. Attempt to proceed
- Expected Result: Validation error shown requiring a currency selection; user cannot proceed without one
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-AVGVAL-04-AVERAGE-TRANSACTION-VALUE-CURRENCY-ALWAYS-SELECTED.spec.ts`
- Notes: Manual: TC_BIZ_AVGVAL_04. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording)

### TC-SE-WIZ-BIZ-MAXDAILY-01-VALID-MAXIMUM-DAILY-VOLUME-ACCEPTED — A valid Maximum Daily Volume is accepted with no validation error
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Maximum Daily Volume: AED 50,000
- Steps:
  1. Select a currency in the 'Maximum Daily Volume' currency dropdown
  2. Enter a valid positive amount
  3. Proceed / Save
- Expected Result: Value and currency are accepted; no validation error is shown
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-MAXDAILY-01-VALID-MAXIMUM-DAILY-VOLUME-ACCEPTED.spec.ts`
- Notes: Manual: TC_BIZ_MAXDAILY_01.

### TC-SE-WIZ-BIZ-MAXDAILY-02-EMPTY-MAXIMUM-DAILY-VOLUME-REJECTED — An empty Maximum Daily Volume shows a \
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Maximum Daily Volume: (empty)
- Steps:
  1. Leave the 'Maximum Daily Volume' amount field empty
  2. Click 'Save and Proceed'
- Expected Result: Inline validation error shown: 'Maximum Daily Volume is required'; user cannot proceed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-MAXDAILY-02-EMPTY-MAXIMUM-DAILY-VOLUME-REJECTED.spec.ts`
- Notes: Manual: TC_BIZ_MAXDAILY_02.

### TC-SE-WIZ-BIZ-MAXDAILY-03-NEGATIVE-OR-ZERO-MAXIMUM-DAILY-VOLUME-REJECTED — A negative or zero Maximum Daily Volume (-1000 / 0) is rejected with a message and the step cannot be completed
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Maximum Daily Volume: -1000 or 0
- Steps:
  1. Enter '0' or a negative number as the 'Maximum Daily Volume' amount
  2. Attempt to proceed
- Expected Result: Validation error shown indicating the amount must be greater than zero; user cannot proceed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-MAXDAILY-03-NEGATIVE-OR-ZERO-MAXIMUM-DAILY-VOLUME-REJECTED.spec.ts`
- Notes: Manual: TC_BIZ_MAXDAILY_03. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording)

### TC-SE-WIZ-BIZ-MAXDAILY-04-MAXIMUM-DAILY-VOLUME-CURRENCY-ALWAYS-SELECTED — The currency of Maximum Daily Volume is always selected (AED), so it can never be left unselected
- Priority: Low
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Maximum Daily Volume: amount entered, currency unselected
- Steps:
  1. Leave the currency dropdown for 'Maximum Daily Volume' at a blank/placeholder state (if possible)
  2. Enter a valid amount
  3. Attempt to proceed
- Expected Result: Validation error shown requiring a currency selection; user cannot proceed without one
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-MAXDAILY-04-MAXIMUM-DAILY-VOLUME-CURRENCY-ALWAYS-SELECTED.spec.ts`
- Notes: Manual: TC_BIZ_MAXDAILY_04. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording)

### TC-SE-WIZ-BIZ-HIGHTXN-01-VALID-HIGHEST-SINGLE-TRANSACTION-VALUE-ACCEPTED — A valid Highest Single Transaction Value is accepted with no validation error
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Highest Single Transaction Value: AED 50,000
- Steps:
  1. Select a currency in the 'Highest Single Transaction Value' currency dropdown
  2. Enter a valid positive amount
  3. Proceed / Save
- Expected Result: Value and currency are accepted; no validation error is shown
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-HIGHTXN-01-VALID-HIGHEST-SINGLE-TRANSACTION-VALUE-ACCEPTED.spec.ts`
- Notes: Manual: TC_BIZ_HIGHTXN_01.

### TC-SE-WIZ-BIZ-HIGHTXN-02-EMPTY-HIGHEST-SINGLE-TRANSACTION-VALUE-REJECTED — An empty Highest Single Transaction Value shows a \
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Highest Single Transaction Value: (empty)
- Steps:
  1. Leave the 'Highest Single Transaction Value' amount field empty
  2. Click 'Save and Proceed'
- Expected Result: Inline validation error shown: 'Highest Single Transaction Value is required'; user cannot proceed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-HIGHTXN-02-EMPTY-HIGHEST-SINGLE-TRANSACTION-VALUE-REJECTED.spec.ts`
- Notes: Manual: TC_BIZ_HIGHTXN_02.

### TC-SE-WIZ-BIZ-HIGHTXN-03-NEGATIVE-OR-ZERO-HIGHEST-SINGLE-TRANSACTION-VALUE-REJECTED — A negative or zero Highest Single Transaction Value (-1000 / 0) is rejected with a message and the step cannot be completed
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Highest Single Transaction Value: -1000 or 0
- Steps:
  1. Enter '0' or a negative number as the 'Highest Single Transaction Value' amount
  2. Attempt to proceed
- Expected Result: Validation error shown indicating the amount must be greater than zero; user cannot proceed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-HIGHTXN-03-NEGATIVE-OR-ZERO-HIGHEST-SINGLE-TRANSACTION-VALUE-REJECTED.spec.ts`
- Notes: Manual: TC_BIZ_HIGHTXN_03. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording)

### TC-SE-WIZ-BIZ-HIGHTXN-04-HIGHEST-SINGLE-TRANSACTION-VALUE-CURRENCY-ALWAYS-SELECTED — The currency of Highest Single Transaction Value is always selected (AED), so it can never be left unselected
- Priority: Low
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Highest Single Transaction Value: amount entered, currency unselected
- Steps:
  1. Leave the currency dropdown for 'Highest Single Transaction Value' at a blank/placeholder state (if possible)
  2. Enter a valid amount
  3. Attempt to proceed
- Expected Result: Validation error shown requiring a currency selection; user cannot proceed without one
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-HIGHTXN-04-HIGHEST-SINGLE-TRANSACTION-VALUE-CURRENCY-ALWAYS-SELECTED.spec.ts`
- Notes: Manual: TC_BIZ_HIGHTXN_04. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording)

### TC-SE-WIZ-BIZ-LOGO-U01-BUSINESS-LOGO-CLEAN-FILE-ACCEPTED — A clean file is scanned and accepted for Business Logo
- Priority: High
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: clean_biz_logo.jpg (within 1 MB)
- Steps:
  1. Navigate to the step containing 'Business Logo'
  2. Select a clean file matching an allowed format (JPG, JPEG, PNG) within 1 MB
  3. Upload
- Expected Result: File passes the ClamAV scan with result 'Clean'; upload completes; file is accepted for this field
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-LOGO-U01-BUSINESS-LOGO-CLEAN-FILE-ACCEPTED.spec.ts`
- Notes: Manual: TC_BIZ_LOGO_U01.

### TC-SE-WIZ-BIZ-LOGO-U02-BUSINESS-LOGO-REQUIRED — Business Logo is mandatory: without a file the step cannot be completed
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Business Logo: (no file uploaded)
- Steps:
  1. Leave 'Business Logo' empty
  2. Click 'Save and Proceed'
- Expected Result: Validation error shown: 'Business Logo is required'; user cannot proceed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-LOGO-U02-BUSINESS-LOGO-REQUIRED.spec.ts`
- Notes: Manual: TC_BIZ_LOGO_U02.

### TC-SE-WIZ-BIZ-LOGO-U03-BUSINESS-LOGO-MALWARE-REJECTED — The EICAR test file is detected and rejected for Business Logo with a clear message
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: eicar_test.jpg
- Steps:
  1. Prepare the EICAR test string as a .jpg file
  2. Upload it to 'Business Logo'
- Expected Result: ClamAV detects the file as infected ('Eicar-Test-Signature'); upload is rejected with a clear, non-technical error message; file is not saved
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-LOGO-U03-BUSINESS-LOGO-MALWARE-REJECTED.spec.ts`
- Notes: Manual: TC_BIZ_LOGO_U03.

### TC-SE-WIZ-BIZ-LOGO-U04-BUSINESS-LOGO-UNSUPPORTED-FORMAT-REJECTED — A file in an unsupported format (.exe) is rejected for Business Logo with a message naming the allowed formats
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: unsupported_file.exe
- Steps:
  1. Select a file in a format not in the allowed list (JPG, JPEG, PNG)
  2. Attempt to upload to 'Business Logo'
- Expected Result: Upload is rejected with a validation error indicating the allowed formats (JPG, JPEG, PNG)
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-LOGO-U04-BUSINESS-LOGO-UNSUPPORTED-FORMAT-REJECTED.spec.ts`
- Notes: Manual: TC_BIZ_LOGO_U04.

### TC-SE-WIZ-BIZ-LOGO-U05-BUSINESS-LOGO-OVERSIZE-REJECTED — A file larger than 1 MB is rejected for Business Logo with a size message
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: oversized_biz_logo.jpg (exceeds 1 MB)
- Steps:
  1. Select a file exceeding 1 MB
  2. Attempt to upload to 'Business Logo'
- Expected Result: Upload is rejected with a validation error indicating the 1 MB size limit
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-LOGO-U05-BUSINESS-LOGO-OVERSIZE-REJECTED.spec.ts`
- Notes: Manual: TC_BIZ_LOGO_U05.

### TC-SE-WIZ-BIZ-LOGO-U06-BUSINESS-LOGO-CORRUPT-FILE-REJECTED — A corrupted file is rejected for Business Logo with a clear message
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: corrupted_biz_logo.jpg
- Steps:
  1. Prepare a deliberately corrupted file with a valid extension
  2. Upload it to 'Business Logo'
- Expected Result: File is rejected with a clear error; no server crash or unhandled exception occurs
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-LOGO-U06-BUSINESS-LOGO-CORRUPT-FILE-REJECTED.spec.ts`
- Notes: Manual: TC_BIZ_LOGO_U06.

### Section: Business Details - Commercial License

### TC-SE-WIZ-CLIC-U01-COMMERCIAL-LICENSE-PROOF-CLEAN-FILE-ACCEPTED — A clean file is scanned and accepted for Commercial License Proof
- Priority: High
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: clean_clic.pdf (within 1 MB)
- Steps:
  1. Navigate to the step containing 'Commercial License Proof'
  2. Select a clean file matching an allowed format (PDF, DOC, DOCX, JPG, JPEG, PNG) within 1 MB
  3. Upload
- Expected Result: File passes the ClamAV scan with result 'Clean'; upload completes; file is accepted for this field
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-CLIC-U01-COMMERCIAL-LICENSE-PROOF-CLEAN-FILE-ACCEPTED.spec.ts`
- Notes: Manual: TC_CLIC_U01.

### TC-SE-WIZ-CLIC-U02-COMMERCIAL-LICENSE-PROOF-REQUIRED — Commercial License Proof is mandatory: without a file the step cannot be completed
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Commercial License Proof: (no file uploaded)
- Steps:
  1. Leave 'Commercial License Proof' empty
  2. Click 'Save and Proceed'
- Expected Result: Validation error shown: 'Commercial License Proof is required'; user cannot proceed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-CLIC-U02-COMMERCIAL-LICENSE-PROOF-REQUIRED.spec.ts`
- Notes: Manual: TC_CLIC_U02.

### TC-SE-WIZ-CLIC-U03-COMMERCIAL-LICENSE-PROOF-MALWARE-REJECTED — The EICAR test file is detected and rejected for Commercial License Proof with a clear message
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: eicar_test.pdf
- Steps:
  1. Prepare the EICAR test string as a .pdf file
  2. Upload it to 'Commercial License Proof'
- Expected Result: ClamAV detects the file as infected ('Eicar-Test-Signature'); upload is rejected with a clear, non-technical error message; file is not saved
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-CLIC-U03-COMMERCIAL-LICENSE-PROOF-MALWARE-REJECTED.spec.ts`
- Notes: Manual: TC_CLIC_U03.

### TC-SE-WIZ-CLIC-U04-COMMERCIAL-LICENSE-PROOF-UNSUPPORTED-FORMAT-REJECTED — A file in an unsupported format (.exe) is rejected for Commercial License Proof with a message naming the allowed formats
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: unsupported_file.exe
- Steps:
  1. Select a file in a format not in the allowed list (PDF, DOC, DOCX, JPG, JPEG, PNG)
  2. Attempt to upload to 'Commercial License Proof'
- Expected Result: Upload is rejected with a validation error indicating the allowed formats (PDF, DOC, DOCX, JPG, JPEG, PNG)
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-CLIC-U04-COMMERCIAL-LICENSE-PROOF-UNSUPPORTED-FORMAT-REJECTED.spec.ts`
- Notes: Manual: TC_CLIC_U04.

### TC-SE-WIZ-CLIC-U05-COMMERCIAL-LICENSE-PROOF-OVERSIZE-REJECTED — A file larger than 1 MB is rejected for Commercial License Proof with a size message
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: oversized_clic.pdf (exceeds 1 MB)
- Steps:
  1. Select a file exceeding 1 MB
  2. Attempt to upload to 'Commercial License Proof'
- Expected Result: Upload is rejected with a validation error indicating the 1 MB size limit
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-CLIC-U05-COMMERCIAL-LICENSE-PROOF-OVERSIZE-REJECTED.spec.ts`
- Notes: Manual: TC_CLIC_U05.

### TC-SE-WIZ-CLIC-U06-COMMERCIAL-LICENSE-PROOF-CORRUPT-FILE-REJECTED — A corrupted file is rejected for Commercial License Proof with a clear message
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: corrupted_clic.pdf
- Steps:
  1. Prepare a deliberately corrupted file with a valid extension
  2. Upload it to 'Commercial License Proof'
- Expected Result: File is rejected with a clear error; no server crash or unhandled exception occurs
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-CLIC-U06-COMMERCIAL-LICENSE-PROOF-CORRUPT-FILE-REJECTED.spec.ts`
- Notes: Manual: TC_CLIC_U06.

### Section: Business Details - Articles of Association

### TC-SE-WIZ-AOA-U01-ARTICLES-OF-ASSOCIATION-PROOF-CLEAN-FILE-ACCEPTED — A clean file is scanned and accepted for Articles of Association Proof
- Priority: High
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: clean_aoa.pdf (within 1 MB)
- Steps:
  1. Navigate to the step containing 'Articles of Association Proof'
  2. Select a clean file matching an allowed format (PDF, DOC, DOCX, JPG, JPEG, PNG) within 1 MB
  3. Upload
- Expected Result: File passes the ClamAV scan with result 'Clean'; upload completes; file is accepted for this field
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-AOA-U01-ARTICLES-OF-ASSOCIATION-PROOF-CLEAN-FILE-ACCEPTED.spec.ts`
- Notes: Manual: TC_AOA_U01. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording)

### TC-SE-WIZ-AOA-U02-ARTICLES-OF-ASSOCIATION-PROOF-REQUIRED — Articles of Association Proof is mandatory: without a file the step cannot be completed
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Articles of Association Proof: (no file uploaded)
- Steps:
  1. Leave 'Articles of Association Proof' empty
  2. Click 'Save and Proceed'
- Expected Result: Validation error shown: 'Articles of Association Proof is required'; user cannot proceed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-AOA-U02-ARTICLES-OF-ASSOCIATION-PROOF-REQUIRED.spec.ts`
- Notes: Manual: TC_AOA_U02.

### TC-SE-WIZ-AOA-U03-ARTICLES-OF-ASSOCIATION-PROOF-MALWARE-REJECTED — The EICAR test file is detected and rejected for Articles of Association Proof with a clear message
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: eicar_test.pdf
- Steps:
  1. Prepare the EICAR test string as a .pdf file
  2. Upload it to 'Articles of Association Proof'
- Expected Result: ClamAV detects the file as infected ('Eicar-Test-Signature'); upload is rejected with a clear, non-technical error message; file is not saved
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-AOA-U03-ARTICLES-OF-ASSOCIATION-PROOF-MALWARE-REJECTED.spec.ts`
- Notes: Manual: TC_AOA_U03.

### TC-SE-WIZ-AOA-U04-ARTICLES-OF-ASSOCIATION-PROOF-UNSUPPORTED-FORMAT-REJECTED — A file in an unsupported format (.exe) is rejected for Articles of Association Proof with a message naming the allowed formats
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: unsupported_file.exe
- Steps:
  1. Select a file in a format not in the allowed list (PDF, DOC, DOCX, JPG, JPEG, PNG)
  2. Attempt to upload to 'Articles of Association Proof'
- Expected Result: Upload is rejected with a validation error indicating the allowed formats (PDF, DOC, DOCX, JPG, JPEG, PNG)
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-AOA-U04-ARTICLES-OF-ASSOCIATION-PROOF-UNSUPPORTED-FORMAT-REJECTED.spec.ts`
- Notes: Manual: TC_AOA_U04.

### TC-SE-WIZ-AOA-U05-ARTICLES-OF-ASSOCIATION-PROOF-OVERSIZE-REJECTED — A file larger than 1 MB is rejected for Articles of Association Proof with a size message
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: oversized_aoa.pdf (exceeds 1 MB)
- Steps:
  1. Select a file exceeding 1 MB
  2. Attempt to upload to 'Articles of Association Proof'
- Expected Result: Upload is rejected with a validation error indicating the 1 MB size limit
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-AOA-U05-ARTICLES-OF-ASSOCIATION-PROOF-OVERSIZE-REJECTED.spec.ts`
- Notes: Manual: TC_AOA_U05.

### TC-SE-WIZ-AOA-U06-ARTICLES-OF-ASSOCIATION-PROOF-CORRUPT-FILE-REJECTED — A corrupted file is rejected for Articles of Association Proof with a clear message
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: corrupted_aoa.pdf
- Steps:
  1. Prepare a deliberately corrupted file with a valid extension
  2. Upload it to 'Articles of Association Proof'
- Expected Result: File is rejected with a clear error; no server crash or unhandled exception occurs
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-AOA-U06-ARTICLES-OF-ASSOCIATION-PROOF-CORRUPT-FILE-REJECTED.spec.ts`
- Notes: Manual: TC_AOA_U06.

### Section: Stakeholder Details

### TC-SE-WIZ-SH-NAME-01-VALID-STAKEHOLDER-NAME-ACCEPTED — A valid Stakeholder Name is accepted with no validation error
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Stakeholder Name: Sergey Kovalenko
- Steps:
  1. Navigate to the step containing 'Stakeholder Name'
  2. Enter a valid value
  3. Proceed / Save
- Expected Result: Value is accepted; no validation error is shown for 'Stakeholder Name'
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-SH-NAME-01-VALID-STAKEHOLDER-NAME-ACCEPTED.spec.ts`
- Notes: Manual: TC_SH_NAME_01.

### TC-SE-WIZ-SH-NAME-02-EMPTY-STAKEHOLDER-NAME-REJECTED — An empty Stakeholder Name shows a \
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Stakeholder Name: (empty)
- Steps:
  1. Leave 'Stakeholder Name' field empty
  2. Click 'Save and Proceed'
- Expected Result: Inline validation error shown: 'Stakeholder Name is required'; user cannot proceed to the next step
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-SH-NAME-02-EMPTY-STAKEHOLDER-NAME-REJECTED.spec.ts`
- Notes: Manual: TC_SH_NAME_02.

### TC-SE-WIZ-SH-NAME-03-SCRIPT-IN-STAKEHOLDER-NAME-INERT — A script in Stakeholder Name runs nothing and is never rendered as markup (it is stripped or rejected)
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Stakeholder Name: <script>alert(1)</script>
- Steps:
  1. Enter a script/SQL injection payload in 'Stakeholder Name'
  2. Attempt to proceed
- Expected Result: Input is sanitized/rejected as invalid; no script executes; no unhandled server error is exposed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-SH-NAME-03-SCRIPT-IN-STAKEHOLDER-NAME-INERT.spec.ts`
- Notes: Manual: TC_SH_NAME_03.

### TC-SE-WIZ-SH-NAME-04-STAKEHOLDER-NAME-MAX-LENGTH-ENFORCED — Stakeholder Name cannot be longer than its limit of 50 characters
- Priority: Low
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Stakeholder Name: 300+ character string
- Steps:
  1. Enter an excessively long value (e.g., 300+ characters) in 'Stakeholder Name'
  2. Attempt to proceed
- Expected Result: Field enforces a sensible maximum length; validation error shown or input blocked beyond the limit
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-SH-NAME-04-STAKEHOLDER-NAME-MAX-LENGTH-ENFORCED.spec.ts`
- Notes: Manual: TC_SH_NAME_04. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording)

### TC-SE-WIZ-SH-DOB-01-VALID-DATE-OF-BIRTH-ACCEPTED — A valid Date of Birth is accepted with no validation error
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Date of Birth: 15-Mar-1985
- Steps:
  1. Navigate to the step containing 'Date of Birth'
  2. Select/enter a valid past date
  3. Proceed / Save
- Expected Result: Value is accepted; no validation error is shown
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-SH-DOB-01-VALID-DATE-OF-BIRTH-ACCEPTED.spec.ts`
- Notes: Manual: TC_SH_DOB_01.

### TC-SE-WIZ-SH-DOB-02-EMPTY-DATE-OF-BIRTH-REJECTED — An empty Date of Birth shows a \
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Date of Birth: (empty)
- Steps:
  1. Leave 'Date of Birth' empty
  2. Click 'Save and Proceed'
- Expected Result: Inline validation error shown: 'Date of Birth is required'; user cannot proceed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-SH-DOB-02-EMPTY-DATE-OF-BIRTH-REJECTED.spec.ts`
- Notes: Manual: TC_SH_DOB_02.

### TC-SE-WIZ-SH-DOB-03-FUTURE-DATE-OF-BIRTH-REJECTED — A Date of Birth in the future is rejected with a message and the step cannot be completed
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Date of Birth: a date after today
- Steps:
  1. Select/enter a date in the future for 'Date of Birth'
  2. Attempt to proceed
- Expected Result: Validation error shown indicating the date cannot be in the future; user cannot proceed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-SH-DOB-03-FUTURE-DATE-OF-BIRTH-REJECTED.spec.ts`
- Notes: Manual: TC_SH_DOB_03. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording)

### TC-SE-WIZ-SH-NAT-01-VALID-NATIONALITY-ACCEPTED — A valid Nationality is accepted with no validation error
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Nationality: United Arab Emirates
- Steps:
  1. Click the 'Nationality' dropdown
  2. Select a valid option
  3. Proceed / Save
- Expected Result: Selected value is accepted and retained; no validation error is shown
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-SH-NAT-01-VALID-NATIONALITY-ACCEPTED.spec.ts`
- Notes: Manual: TC_SH_NAT_01.

### TC-SE-WIZ-SH-NAT-02-EMPTY-NATIONALITY-REJECTED — An empty Nationality shows a \
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Nationality: (unselected)
- Steps:
  1. Leave 'Nationality' at its default/placeholder state
  2. Click 'Save and Proceed'
- Expected Result: Inline validation error shown: 'Nationality is required'; user cannot proceed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-SH-NAT-02-EMPTY-NATIONALITY-REJECTED.spec.ts`
- Notes: Manual: TC_SH_NAT_02.

### TC-SE-WIZ-SH-RES-01-VALID-RESIDENCY-ACCEPTED — A valid Residency is accepted with no validation error
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Residency: United Arab Emirates
- Steps:
  1. Click the 'Residency' dropdown
  2. Select a valid option
  3. Proceed / Save
- Expected Result: Selected value is accepted and retained; no validation error is shown
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-SH-RES-01-VALID-RESIDENCY-ACCEPTED.spec.ts`
- Notes: Manual: TC_SH_RES_01.

### TC-SE-WIZ-SH-RES-02-EMPTY-RESIDENCY-REJECTED — An empty Residency shows a \
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Residency: (unselected)
- Steps:
  1. Leave 'Residency' at its default/placeholder state
  2. Click 'Save and Proceed'
- Expected Result: Inline validation error shown: 'Residency is required'; user cannot proceed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-SH-RES-02-EMPTY-RESIDENCY-REJECTED.spec.ts`
- Notes: Manual: TC_SH_RES_02.

### TC-SE-WIZ-SH-SHARE-01-VALID-SHARE-PERCENTAGE-ACCEPTED — A valid Share Percentage is accepted with no validation error
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Share Percentage: 45
- Steps:
  1. Navigate to the step containing 'Share Percentage'
  2. Enter a valid positive numeric value
  3. Proceed / Save
- Expected Result: Value is accepted; no validation error is shown for 'Share Percentage'
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-SH-SHARE-01-VALID-SHARE-PERCENTAGE-ACCEPTED.spec.ts`
- Notes: Manual: TC_SH_SHARE_01.

### TC-SE-WIZ-SH-SHARE-02-EMPTY-SHARE-PERCENTAGE-REJECTED — An empty Share Percentage shows a \
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Share Percentage: (empty)
- Steps:
  1. Leave 'Share Percentage' field empty
  2. Click 'Save and Proceed'
- Expected Result: Inline validation error shown: 'Share Percentage is required'; user cannot proceed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-SH-SHARE-02-EMPTY-SHARE-PERCENTAGE-REJECTED.spec.ts`
- Notes: Manual: TC_SH_SHARE_02.

### TC-SE-WIZ-SH-SHARE-03-NEGATIVE-OR-ZERO-SHARE-PERCENTAGE-REJECTED — A negative or zero Share Percentage (-5 / 0) is rejected with a message and the step cannot be completed
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Share Percentage: -5 or 0
- Steps:
  1. Enter '0' or a negative number in 'Share Percentage'
  2. Attempt to proceed
- Expected Result: Validation error shown indicating the value must be greater than zero; user cannot proceed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-SH-SHARE-03-NEGATIVE-OR-ZERO-SHARE-PERCENTAGE-REJECTED.spec.ts`
- Notes: Manual: TC_SH_SHARE_03. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording)

### TC-SE-WIZ-SH-SHARE-04-NON-NUMERIC-SHARE-PERCENTAGE-REJECTED — Letters in Share Percentage are not accepted
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Share Percentage: abc
- Steps:
  1. Enter letters/special characters in 'Share Percentage' (e.g., 'abc', '12@3')
  2. Attempt to proceed
- Expected Result: Field rejects non-numeric input; validation error shown or characters are not accepted at all
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-SH-SHARE-04-NON-NUMERIC-SHARE-PERCENTAGE-REJECTED.spec.ts`
- Notes: Manual: TC_SH_SHARE_04.

### TC-SE-WIZ-SH-IDTYPE-01-VALID-ID-TYPE-ACCEPTED — A valid ID Type is accepted with no validation error
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: ID Type: Passport
- Steps:
  1. Click the 'ID Type' dropdown
  2. Select a valid option
  3. Proceed / Save
- Expected Result: Selected value is accepted and retained; no validation error is shown
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-SH-IDTYPE-01-VALID-ID-TYPE-ACCEPTED.spec.ts`
- Notes: Manual: TC_SH_IDTYPE_01.

### TC-SE-WIZ-SH-IDTYPE-02-EMPTY-ID-TYPE-REJECTED — An empty ID Type shows a \
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: ID Type: (unselected)
- Steps:
  1. Leave 'ID Type' at its default/placeholder state
  2. Click 'Save and Proceed'
- Expected Result: Inline validation error shown: 'ID Type is required'; user cannot proceed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-SH-IDTYPE-02-EMPTY-ID-TYPE-REJECTED.spec.ts`
- Notes: Manual: TC_SH_IDTYPE_02.

### TC-SE-WIZ-SH-IDTYPE-03-ID-TYPE-OPTIONS-COMPLETE — ID Type offers its complete list of options with no duplicates or blanks
- Priority: Low
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: ID Type: full option list
- Steps:
  1. Click the 'ID Type' dropdown
  2. Review the full list of available options
- Expected Result: All expected options are present, correctly spelled, and in a logical order (e.g., alphabetical)
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-SH-IDTYPE-03-ID-TYPE-OPTIONS-COMPLETE.spec.ts`
- Notes: Manual: TC_SH_IDTYPE_03. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording)

### TC-SE-WIZ-SH-IDNUM-01-VALID-ID-NUMBER-ACCEPTED — A valid ID Number is accepted with no validation error
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: ID Number: A1234567
- Steps:
  1. Navigate to the step containing 'ID Number'
  2. Enter a valid value matching the expected format
  3. Proceed / Save
- Expected Result: Value is accepted; no validation error is shown for 'ID Number'
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-SH-IDNUM-01-VALID-ID-NUMBER-ACCEPTED.spec.ts`
- Notes: Manual: TC_SH_IDNUM_01.

### TC-SE-WIZ-SH-IDNUM-02-EMPTY-ID-NUMBER-REJECTED — An empty ID Number shows a \
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: ID Number: (empty)
- Steps:
  1. Leave 'ID Number' field empty
  2. Click 'Save and Proceed'
- Expected Result: Inline validation error shown: 'ID Number is required'; user cannot proceed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-SH-IDNUM-02-EMPTY-ID-NUMBER-REJECTED.spec.ts`
- Notes: Manual: TC_SH_IDNUM_02.

### TC-SE-WIZ-SH-IDNUM-03-INVALID-ID-NUMBER-REJECTED — An invalid ID Number (12@#$) is rejected with a message and the step cannot be completed
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: ID Number: 12@#$
- Steps:
  1. Enter a value that does not match the expected format for 'ID Number' (e.g., 12@#$)
  2. Attempt to proceed
- Expected Result: Validation error shown indicating the expected format for 'ID Number'; user cannot proceed with invalid input
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-SH-IDNUM-03-INVALID-ID-NUMBER-REJECTED.spec.ts`
- Notes: Manual: TC_SH_IDNUM_03. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording)

### TC-SE-WIZ-SH-IDNUM-04-DUPLICATE-ID-NUMBER-REJECTED — A ID Number that is already used is rejected (needs a real save)
- Priority: Low
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: ID Number: duplicate value
- Steps:
  1. Enter a value for 'ID Number' that is already registered/used elsewhere in the system
  2. Attempt to proceed
- Expected Result: Validation error shown if uniqueness is enforced for this field; otherwise value is accepted normally
- Automation script path: `source/web/chrome/specs/Supplier Entity/Not Executed/SE-WIZ-SH-IDNUM-04-DUPLICATE-ID-NUMBER-REJECTED.spec.ts`
- Notes: Manual: TC_SH_IDNUM_04. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording) Blocked placeholder.

### TC-SE-WIZ-SH-IDCOPY-U01-STAKEHOLDER-ID-COPY-CLEAN-FILE-ACCEPTED — A clean file is scanned and accepted for Stakeholder ID Copy
- Priority: High
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: clean_sh_idcopy.pdf (within 1 MB)
- Steps:
  1. Navigate to the step containing 'Stakeholder ID Copy'
  2. Select a clean file matching an allowed format (PDF, JPG, JPEG) within 1 MB
  3. Upload
- Expected Result: File passes the ClamAV scan with result 'Clean'; upload completes; file is accepted for this field
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-SH-IDCOPY-U01-STAKEHOLDER-ID-COPY-CLEAN-FILE-ACCEPTED.spec.ts`
- Notes: Manual: TC_SH_IDCOPY_U01.

### TC-SE-WIZ-SH-IDCOPY-U02-STAKEHOLDER-ID-COPY-REQUIRED — Stakeholder ID Copy is mandatory: without a file the step cannot be completed
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Stakeholder ID Copy: (no file uploaded)
- Steps:
  1. Leave 'Stakeholder ID Copy' empty
  2. Click 'Save and Proceed'
- Expected Result: Validation error shown: 'Stakeholder ID Copy is required'; user cannot proceed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-SH-IDCOPY-U02-STAKEHOLDER-ID-COPY-REQUIRED.spec.ts`
- Notes: Manual: TC_SH_IDCOPY_U02.

### TC-SE-WIZ-SH-IDCOPY-U03-STAKEHOLDER-ID-COPY-MALWARE-REJECTED — The EICAR test file is detected and rejected for Stakeholder ID Copy with a clear message
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: eicar_test.pdf
- Steps:
  1. Prepare the EICAR test string as a .pdf file
  2. Upload it to 'Stakeholder ID Copy'
- Expected Result: ClamAV detects the file as infected ('Eicar-Test-Signature'); upload is rejected with a clear, non-technical error message; file is not saved
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-SH-IDCOPY-U03-STAKEHOLDER-ID-COPY-MALWARE-REJECTED.spec.ts`
- Notes: Manual: TC_SH_IDCOPY_U03.

### TC-SE-WIZ-SH-IDCOPY-U04-STAKEHOLDER-ID-COPY-UNSUPPORTED-FORMAT-REJECTED — A file in an unsupported format (.exe) is rejected for Stakeholder ID Copy with a message naming the allowed formats
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: unsupported_file.exe
- Steps:
  1. Select a file in a format not in the allowed list (PDF, JPG, JPEG)
  2. Attempt to upload to 'Stakeholder ID Copy'
- Expected Result: Upload is rejected with a validation error indicating the allowed formats (PDF, JPG, JPEG)
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-SH-IDCOPY-U04-STAKEHOLDER-ID-COPY-UNSUPPORTED-FORMAT-REJECTED.spec.ts`
- Notes: Manual: TC_SH_IDCOPY_U04.

### TC-SE-WIZ-SH-IDCOPY-U05-STAKEHOLDER-ID-COPY-OVERSIZE-REJECTED — A file larger than 1 MB is rejected for Stakeholder ID Copy with a size message
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: oversized_sh_idcopy.pdf (exceeds 1 MB)
- Steps:
  1. Select a file exceeding 1 MB
  2. Attempt to upload to 'Stakeholder ID Copy'
- Expected Result: Upload is rejected with a validation error indicating the 1 MB size limit
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-SH-IDCOPY-U05-STAKEHOLDER-ID-COPY-OVERSIZE-REJECTED.spec.ts`
- Notes: Manual: TC_SH_IDCOPY_U05.

### TC-SE-WIZ-SH-IDCOPY-U06-STAKEHOLDER-ID-COPY-CORRUPT-FILE-REJECTED — A corrupted file is rejected for Stakeholder ID Copy with a clear message
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: corrupted_sh_idcopy.pdf
- Steps:
  1. Prepare a deliberately corrupted file with a valid extension
  2. Upload it to 'Stakeholder ID Copy'
- Expected Result: File is rejected with a clear error; no server crash or unhandled exception occurs
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-SH-IDCOPY-U06-STAKEHOLDER-ID-COPY-CORRUPT-FILE-REJECTED.spec.ts`
- Notes: Manual: TC_SH_IDCOPY_U06.

### TC-SE-WIZ-SH-ADD01-MULTIPLE-STAKEHOLDERS-LISTED — Two stakeholders (60% and 40%) are added and both are listed with all their details
- Priority: High
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Stakeholder A: 60% share; Stakeholder B: 40% share
- Steps:
  1. Fill in valid stakeholder details
  2. Click 'ADD STAKEHOLDER'
  3. Repeat for a second stakeholder
  4. Verify both appear in the stakeholders table
- Expected Result: Both stakeholders are added and listed correctly in the table with all entered details (Full Name, DOB, Nationality, Residency, Share%, ID Type, ID Number)
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-SH-ADD01-MULTIPLE-STAKEHOLDERS-LISTED.spec.ts`
- Notes: Manual: TC_SH_ADD01.

### TC-SE-WIZ-SH-ADD02-STAKEHOLDER-EDIT-AND-REMOVE — An added stakeholder can be edited and removed and the table follows
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Existing stakeholder row
- Steps:
  1. Add a stakeholder
  2. Locate the edit/delete action for that row in the stakeholders table
  3. Edit or remove the entry
- Expected Result: Stakeholder details can be edited or removed correctly; the table updates accordingly
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-SH-ADD02-STAKEHOLDER-EDIT-AND-REMOVE.spec.ts`
- Notes: Manual: TC_SH_ADD02. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording)

### TC-SE-WIZ-SH-SHARE-SUM01-SHARES-OVER-100-REJECTED — Shares that add up to more than 100% (70% + 50%) are rejected and the step cannot be completed
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Stakeholder A: 70%; Stakeholder B: 50% (total 120%)
- Steps:
  1. Add stakeholders whose Share Percentage values sum to more than 100%
  2. Attempt to proceed
- Expected Result: Validation error shown indicating total shareholding cannot exceed 100%; user cannot proceed until corrected
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-SH-SHARE-SUM01-SHARES-OVER-100-REJECTED.spec.ts`
- Notes: Manual: TC_SH_SHARE_SUM01. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording)

### TC-SE-WIZ-SH-SHARE-SUM02-SHARES-EXACTLY-100-ACCEPTED — Shares that add up to exactly 100% (60% + 40%) are accepted and the user moves on to the next step
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Stakeholder A: 60%; Stakeholder B: 40% (total 100%)
- Steps:
  1. Add stakeholders whose Share Percentage values sum to exactly 100%
  2. Attempt to proceed
- Expected Result: Validation passes; user can proceed to the next step
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-SH-SHARE-SUM02-SHARES-EXACTLY-100-ACCEPTED.spec.ts`
- Notes: Manual: TC_SH_SHARE_SUM02.

### TC-SE-WIZ-SH-MIN01-AT-LEAST-ONE-STAKEHOLDER-REQUIRED — With no stakeholder added the step cannot be completed and a message asks for one
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: No stakeholders added
- Steps:
  1. Do not add any stakeholder
  2. Attempt to click 'Save and Proceed'
- Expected Result: Validation error shown requiring at least one stakeholder to be added; user cannot proceed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-SH-MIN01-AT-LEAST-ONE-STAKEHOLDER-REQUIRED.spec.ts`
- Notes: Manual: TC_SH_MIN01.

### Section: Authorized Signatory Details

### TC-SE-WIZ-AS-NAME-01-VALID-AUTHORIZED-SIGNATORY-NAME-ACCEPTED — A valid Authorized Signatory Name is accepted with no validation error
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Authorized Signatory Name: Rehan
- Steps:
  1. Navigate to the step containing 'Authorized Signatory Name'
  2. Enter a valid value
  3. Proceed / Save
- Expected Result: Value is accepted; no validation error is shown for 'Authorized Signatory Name'
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-AS-NAME-01-VALID-AUTHORIZED-SIGNATORY-NAME-ACCEPTED.spec.ts`
- Notes: Manual: TC_AS_NAME_01.

### TC-SE-WIZ-AS-NAME-02-EMPTY-AUTHORIZED-SIGNATORY-NAME-REJECTED — An empty Authorized Signatory Name shows a \
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Authorized Signatory Name: (empty)
- Steps:
  1. Leave 'Authorized Signatory Name' field empty
  2. Click 'Save and Proceed'
- Expected Result: Inline validation error shown: 'Authorized Signatory Name is required'; user cannot proceed to the next step
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-AS-NAME-02-EMPTY-AUTHORIZED-SIGNATORY-NAME-REJECTED.spec.ts`
- Notes: Manual: TC_AS_NAME_02.

### TC-SE-WIZ-AS-NAME-03-SCRIPT-IN-AUTHORIZED-SIGNATORY-NAME-INERT — A script in Authorized Signatory Name runs nothing and is never rendered as markup (it is stripped or rejected)
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Authorized Signatory Name: <script>alert(1)</script>
- Steps:
  1. Enter a script/SQL injection payload in 'Authorized Signatory Name'
  2. Attempt to proceed
- Expected Result: Input is sanitized/rejected as invalid; no script executes; no unhandled server error is exposed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-AS-NAME-03-SCRIPT-IN-AUTHORIZED-SIGNATORY-NAME-INERT.spec.ts`
- Notes: Manual: TC_AS_NAME_03.

### TC-SE-WIZ-AS-NAME-04-AUTHORIZED-SIGNATORY-NAME-MAX-LENGTH-ENFORCED — Authorized Signatory Name cannot be longer than its limit of 50 characters
- Priority: Low
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Authorized Signatory Name: 300+ character string
- Steps:
  1. Enter an excessively long value (e.g., 300+ characters) in 'Authorized Signatory Name'
  2. Attempt to proceed
- Expected Result: Field enforces a sensible maximum length; validation error shown or input blocked beyond the limit
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-AS-NAME-04-AUTHORIZED-SIGNATORY-NAME-MAX-LENGTH-ENFORCED.spec.ts`
- Notes: Manual: TC_AS_NAME_04. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording)

### TC-SE-WIZ-AS-DESIG-01-VALID-DESIGNATION-ACCEPTED — A valid Designation is accepted with no validation error
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Designation: Head of Management
- Steps:
  1. Navigate to the step containing 'Designation'
  2. Enter a valid value
  3. Proceed / Save
- Expected Result: Value is accepted; no validation error is shown for 'Designation'
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-AS-DESIG-01-VALID-DESIGNATION-ACCEPTED.spec.ts`
- Notes: Manual: TC_AS_DESIG_01.

### TC-SE-WIZ-AS-DESIG-02-EMPTY-DESIGNATION-REJECTED — An empty Designation shows a \
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Designation: (empty)
- Steps:
  1. Leave 'Designation' field empty
  2. Click 'Save and Proceed'
- Expected Result: Inline validation error shown: 'Designation is required'; user cannot proceed to the next step
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-AS-DESIG-02-EMPTY-DESIGNATION-REJECTED.spec.ts`
- Notes: Manual: TC_AS_DESIG_02.

### TC-SE-WIZ-AS-DESIG-03-SCRIPT-IN-DESIGNATION-INERT — A script in Designation runs nothing and is never rendered as markup (it is stripped or rejected)
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Designation: <script>alert(1)</script>
- Steps:
  1. Enter a script/SQL injection payload in 'Designation'
  2. Attempt to proceed
- Expected Result: Input is sanitized/rejected as invalid; no script executes; no unhandled server error is exposed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-AS-DESIG-03-SCRIPT-IN-DESIGNATION-INERT.spec.ts`
- Notes: Manual: TC_AS_DESIG_03.

### TC-SE-WIZ-AS-DESIG-04-DESIGNATION-MAX-LENGTH-ENFORCED — Designation cannot be longer than its limit of 50 characters
- Priority: Low
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Designation: 300+ character string
- Steps:
  1. Enter an excessively long value (e.g., 300+ characters) in 'Designation'
  2. Attempt to proceed
- Expected Result: Field enforces a sensible maximum length; validation error shown or input blocked beyond the limit
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-AS-DESIG-04-DESIGNATION-MAX-LENGTH-ENFORCED.spec.ts`
- Notes: Manual: TC_AS_DESIG_04. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording)

### TC-SE-WIZ-AS-EMAIL-01-VALID-EMAIL-ACCEPTED — A valid Email is accepted with no validation error
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Email: rehan.airlines@rehanairlines.com
- Steps:
  1. Navigate to the step containing 'Email'
  2. Enter a valid email address
  3. Proceed / Save
- Expected Result: Value is accepted; no validation error is shown
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-AS-EMAIL-01-VALID-EMAIL-ACCEPTED.spec.ts`
- Notes: Manual: TC_AS_EMAIL_01.

### TC-SE-WIZ-AS-EMAIL-02-EMPTY-EMAIL-REJECTED — An empty Email shows a \
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Email: (empty)
- Steps:
  1. Leave 'Email' empty
  2. Click 'Save and Proceed'
- Expected Result: Inline validation error shown: 'Email is required'; user cannot proceed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-AS-EMAIL-02-EMPTY-EMAIL-REJECTED.spec.ts`
- Notes: Manual: TC_AS_EMAIL_02.

### TC-SE-WIZ-AS-EMAIL-03-INVALID-EMAIL-REJECTED — An invalid Email (user@ / user.com) is rejected with a message and the step cannot be completed
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Email: user@, user.com
- Steps:
  1. Enter a malformed email (e.g., 'user@', 'user.com')
  2. Attempt to proceed
- Expected Result: Validation error shown: 'Enter a valid email address'; user cannot proceed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-AS-EMAIL-03-INVALID-EMAIL-REJECTED.spec.ts`
- Notes: Manual: TC_AS_EMAIL_03.

### TC-SE-WIZ-AS-DOB-01-VALID-DATE-OF-BIRTH-ACCEPTED — A valid Date of Birth is accepted with no validation error
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Date of Birth: 10-Jan-1980
- Steps:
  1. Navigate to the step containing 'Date of Birth'
  2. Select/enter a valid past date
  3. Proceed / Save
- Expected Result: Value is accepted; no validation error is shown
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-AS-DOB-01-VALID-DATE-OF-BIRTH-ACCEPTED.spec.ts`
- Notes: Manual: TC_AS_DOB_01.

### TC-SE-WIZ-AS-DOB-02-EMPTY-DATE-OF-BIRTH-REJECTED — An empty Date of Birth shows a \
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Date of Birth: (empty)
- Steps:
  1. Leave 'Date of Birth' empty
  2. Click 'Save and Proceed'
- Expected Result: Inline validation error shown: 'Date of Birth is required'; user cannot proceed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-AS-DOB-02-EMPTY-DATE-OF-BIRTH-REJECTED.spec.ts`
- Notes: Manual: TC_AS_DOB_02.

### TC-SE-WIZ-AS-DOB-03-FUTURE-DATE-OF-BIRTH-REJECTED — A Date of Birth in the future is rejected with a message and the step cannot be completed
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Date of Birth: a date after today
- Steps:
  1. Select/enter a date in the future for 'Date of Birth'
  2. Attempt to proceed
- Expected Result: Validation error shown indicating the date cannot be in the future; user cannot proceed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-AS-DOB-03-FUTURE-DATE-OF-BIRTH-REJECTED.spec.ts`
- Notes: Manual: TC_AS_DOB_03. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording)

### TC-SE-WIZ-AS-NAT-01-VALID-NATIONALITY-ACCEPTED — A valid Nationality is accepted with no validation error
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Nationality: United Arab Emirates
- Steps:
  1. Click the 'Nationality' dropdown
  2. Select a valid option
  3. Proceed / Save
- Expected Result: Selected value is accepted and retained; no validation error is shown
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-AS-NAT-01-VALID-NATIONALITY-ACCEPTED.spec.ts`
- Notes: Manual: TC_AS_NAT_01.

### TC-SE-WIZ-AS-NAT-02-EMPTY-NATIONALITY-REJECTED — An empty Nationality shows a \
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Nationality: (unselected)
- Steps:
  1. Leave 'Nationality' at its default/placeholder state
  2. Click 'Save and Proceed'
- Expected Result: Inline validation error shown: 'Nationality is required'; user cannot proceed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-AS-NAT-02-EMPTY-NATIONALITY-REJECTED.spec.ts`
- Notes: Manual: TC_AS_NAT_02.

### TC-SE-WIZ-AS-RES-01-VALID-RESIDENCY-ACCEPTED — A valid Residency is accepted with no validation error
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Residency: United Arab Emirates
- Steps:
  1. Click the 'Residency' dropdown
  2. Select a valid option
  3. Proceed / Save
- Expected Result: Selected value is accepted and retained; no validation error is shown
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-AS-RES-01-VALID-RESIDENCY-ACCEPTED.spec.ts`
- Notes: Manual: TC_AS_RES_01.

### TC-SE-WIZ-AS-RES-02-EMPTY-RESIDENCY-REJECTED — An empty Residency shows a \
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Residency: (unselected)
- Steps:
  1. Leave 'Residency' at its default/placeholder state
  2. Click 'Save and Proceed'
- Expected Result: Inline validation error shown: 'Residency is required'; user cannot proceed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-AS-RES-02-EMPTY-RESIDENCY-REJECTED.spec.ts`
- Notes: Manual: TC_AS_RES_02.

### TC-SE-WIZ-AS-IDTYPE-01-VALID-ID-TYPE-ACCEPTED — A valid ID Type is accepted with no validation error
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: ID Type: Emirates ID
- Steps:
  1. Click the 'ID Type' dropdown
  2. Select a valid option
  3. Proceed / Save
- Expected Result: Selected value is accepted and retained; no validation error is shown
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-AS-IDTYPE-01-VALID-ID-TYPE-ACCEPTED.spec.ts`
- Notes: Manual: TC_AS_IDTYPE_01.

### TC-SE-WIZ-AS-IDTYPE-02-EMPTY-ID-TYPE-REJECTED — An empty ID Type shows a \
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: ID Type: (unselected)
- Steps:
  1. Leave 'ID Type' at its default/placeholder state
  2. Click 'Save and Proceed'
- Expected Result: Inline validation error shown: 'ID Type is required'; user cannot proceed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-AS-IDTYPE-02-EMPTY-ID-TYPE-REJECTED.spec.ts`
- Notes: Manual: TC_AS_IDTYPE_02.

### TC-SE-WIZ-AS-IDTYPE-03-ID-TYPE-OPTIONS-COMPLETE — ID Type offers its complete list of options with no duplicates or blanks
- Priority: Low
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: ID Type: full option list
- Steps:
  1. Click the 'ID Type' dropdown
  2. Review the full list of available options
- Expected Result: All expected options are present, correctly spelled, and in a logical order (e.g., alphabetical)
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-AS-IDTYPE-03-ID-TYPE-OPTIONS-COMPLETE.spec.ts`
- Notes: Manual: TC_AS_IDTYPE_03. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording)

### TC-SE-WIZ-AS-IDNUM-01-VALID-ID-NUMBER-ACCEPTED — A valid ID Number is accepted with no validation error
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: ID Number: 784-1980-1234567-1
- Steps:
  1. Navigate to the step containing 'ID Number'
  2. Enter a valid value matching the expected format
  3. Proceed / Save
- Expected Result: Value is accepted; no validation error is shown for 'ID Number'
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-AS-IDNUM-01-VALID-ID-NUMBER-ACCEPTED.spec.ts`
- Notes: Manual: TC_AS_IDNUM_01.

### TC-SE-WIZ-AS-IDNUM-02-EMPTY-ID-NUMBER-REJECTED — An empty ID Number shows a \
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: ID Number: (empty)
- Steps:
  1. Leave 'ID Number' field empty
  2. Click 'Save and Proceed'
- Expected Result: Inline validation error shown: 'ID Number is required'; user cannot proceed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-AS-IDNUM-02-EMPTY-ID-NUMBER-REJECTED.spec.ts`
- Notes: Manual: TC_AS_IDNUM_02.

### TC-SE-WIZ-AS-IDNUM-03-INVALID-ID-NUMBER-REJECTED — An invalid ID Number (784-abc-###) is rejected with a message and the step cannot be completed
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: ID Number: 784-abc-###
- Steps:
  1. Enter a value that does not match the expected format for 'ID Number' (e.g., 784-abc-###)
  2. Attempt to proceed
- Expected Result: Validation error shown indicating the expected format for 'ID Number'; user cannot proceed with invalid input
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-AS-IDNUM-03-INVALID-ID-NUMBER-REJECTED.spec.ts`
- Notes: Manual: TC_AS_IDNUM_03. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording)

### TC-SE-WIZ-AS-IDNUM-04-DUPLICATE-ID-NUMBER-REJECTED — A ID Number that is already used is rejected (needs a real save)
- Priority: Low
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: ID Number: duplicate value
- Steps:
  1. Enter a value for 'ID Number' that is already registered/used elsewhere in the system
  2. Attempt to proceed
- Expected Result: Validation error shown if uniqueness is enforced for this field; otherwise value is accepted normally
- Automation script path: `source/web/chrome/specs/Supplier Entity/Not Executed/SE-WIZ-AS-IDNUM-04-DUPLICATE-ID-NUMBER-REJECTED.spec.ts`
- Notes: Manual: TC_AS_IDNUM_04. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording) Blocked placeholder.

### TC-SE-WIZ-AS-UPLOAD-CHK01-NO-ID-COPY-UPLOAD-ON-SIGNATORY — The Authorized Signatory step has no ID Copy upload (so there is nothing to scan)
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: N/A
- Steps:
  1. Navigate to the Authorized Signatory Details step
  2. Scroll through the full form to check for an ID Copy upload field
- Expected Result: Confirm whether an ID Copy upload field exists for this step; if so, apply the standard upload + ClamAV test set (see Stakeholder ID Copy pattern) to it
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-AS-UPLOAD-CHK01-NO-ID-COPY-UPLOAD-ON-SIGNATORY.spec.ts`
- Notes: Manual: TC_AS_UPLOAD_CHK01. Manual remark: Not clearly visible in the recording — confirm with Dev/BA and add upload-specific test cases if applicable

### Section: Bank Account Details

### TC-SE-WIZ-BANK-IBAN-01-VALID-IBAN-ACCEPTED — A valid IBAN is accepted with no validation error
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: IBAN: AE278347873827842378347234
- Steps:
  1. Navigate to the step containing 'IBAN'
  2. Enter a valid value matching the expected format
  3. Proceed / Save
- Expected Result: Value is accepted; no validation error is shown for 'IBAN'
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BANK-IBAN-01-VALID-IBAN-ACCEPTED.spec.ts`
- Notes: Manual: TC_BANK_IBAN_01.

### TC-SE-WIZ-BANK-IBAN-02-EMPTY-IBAN-REJECTED — An empty IBAN shows a \
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: IBAN: (empty)
- Steps:
  1. Leave 'IBAN' field empty
  2. Click 'Save and Proceed'
- Expected Result: Inline validation error shown: 'IBAN is required'; user cannot proceed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BANK-IBAN-02-EMPTY-IBAN-REJECTED.spec.ts`
- Notes: Manual: TC_BANK_IBAN_02.

### TC-SE-WIZ-BANK-IBAN-03-INVALID-IBAN-REJECTED — An invalid IBAN (AE12) is rejected with a message and the step cannot be completed
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: IBAN: AE12
- Steps:
  1. Enter a value that does not match the expected format for 'IBAN' (e.g., AE12)
  2. Attempt to proceed
- Expected Result: Validation error shown indicating the expected format for 'IBAN'; user cannot proceed with invalid input
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BANK-IBAN-03-INVALID-IBAN-REJECTED.spec.ts`
- Notes: Manual: TC_BANK_IBAN_03. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording)

### TC-SE-WIZ-BANK-IBAN-04-DUPLICATE-IBAN-REJECTED — A IBAN that is already used is rejected (needs a real save)
- Priority: Low
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: IBAN: duplicate value
- Steps:
  1. Enter a value for 'IBAN' that is already registered/used elsewhere in the system
  2. Attempt to proceed
- Expected Result: Validation error shown if uniqueness is enforced for this field; otherwise value is accepted normally
- Automation script path: `source/web/chrome/specs/Supplier Entity/Not Executed/SE-WIZ-BANK-IBAN-04-DUPLICATE-IBAN-REJECTED.spec.ts`
- Notes: Manual: TC_BANK_IBAN_04. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording) Blocked placeholder.

### TC-SE-WIZ-BANK-ACCNUM-01-VALID-ACCOUNT-NUMBER-ACCEPTED — A valid Account Number is accepted with no validation error
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Account Number: 1234567890123
- Steps:
  1. Navigate to the step containing 'Account Number'
  2. Enter a valid value matching the expected format
  3. Proceed / Save
- Expected Result: Value is accepted; no validation error is shown for 'Account Number'
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BANK-ACCNUM-01-VALID-ACCOUNT-NUMBER-ACCEPTED.spec.ts`
- Notes: Manual: TC_BANK_ACCNUM_01.

### TC-SE-WIZ-BANK-ACCNUM-02-EMPTY-ACCOUNT-NUMBER-REJECTED — An empty Account Number shows a \
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Account Number: (empty)
- Steps:
  1. Leave 'Account Number' field empty
  2. Click 'Save and Proceed'
- Expected Result: Inline validation error shown: 'Account Number is required'; user cannot proceed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BANK-ACCNUM-02-EMPTY-ACCOUNT-NUMBER-REJECTED.spec.ts`
- Notes: Manual: TC_BANK_ACCNUM_02.

### TC-SE-WIZ-BANK-ACCNUM-03-INVALID-ACCOUNT-NUMBER-REJECTED — An invalid Account Number (12ab@#) is rejected with a message and the step cannot be completed
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Account Number: None
- Steps:
  1. Enter a value that does not match the expected format for 'Account Number' (e.g., None)
  2. Attempt to proceed
- Expected Result: Validation error shown indicating the expected format for 'Account Number'; user cannot proceed with invalid input
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BANK-ACCNUM-03-INVALID-ACCOUNT-NUMBER-REJECTED.spec.ts`
- Notes: Manual: TC_BANK_ACCNUM_03. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording)

### TC-SE-WIZ-BANK-ACCNUM-04-DUPLICATE-ACCOUNT-NUMBER-REJECTED — A Account Number that is already used is rejected (needs a real save)
- Priority: Low
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Account Number: duplicate value
- Steps:
  1. Enter a value for 'Account Number' that is already registered/used elsewhere in the system
  2. Attempt to proceed
- Expected Result: Validation error shown if uniqueness is enforced for this field; otherwise value is accepted normally
- Automation script path: `source/web/chrome/specs/Supplier Entity/Not Executed/SE-WIZ-BANK-ACCNUM-04-DUPLICATE-ACCOUNT-NUMBER-REJECTED.spec.ts`
- Notes: Manual: TC_BANK_ACCNUM_04. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording) Blocked placeholder.

### TC-SE-WIZ-BANK-ACCNAME-01-VALID-ACCOUNT-NAME-ACCEPTED — A valid Account Name is accepted with no validation error
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Account Name: Rehan Airlines LLC
- Steps:
  1. Navigate to the step containing 'Account Name'
  2. Enter a valid value
  3. Proceed / Save
- Expected Result: Value is accepted; no validation error is shown for 'Account Name'
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BANK-ACCNAME-01-VALID-ACCOUNT-NAME-ACCEPTED.spec.ts`
- Notes: Manual: TC_BANK_ACCNAME_01.

### TC-SE-WIZ-BANK-ACCNAME-02-EMPTY-ACCOUNT-NAME-REJECTED — An empty Account Name shows a \
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Account Name: (empty)
- Steps:
  1. Leave 'Account Name' field empty
  2. Click 'Save and Proceed'
- Expected Result: Inline validation error shown: 'Account Name is required'; user cannot proceed to the next step
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BANK-ACCNAME-02-EMPTY-ACCOUNT-NAME-REJECTED.spec.ts`
- Notes: Manual: TC_BANK_ACCNAME_02.

### TC-SE-WIZ-BANK-ACCNAME-03-SCRIPT-IN-ACCOUNT-NAME-INERT — A script in Account Name runs nothing and is never rendered as markup (it is stripped or rejected)
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Account Name: <script>alert(1)</script>
- Steps:
  1. Enter a script/SQL injection payload in 'Account Name'
  2. Attempt to proceed
- Expected Result: Input is sanitized/rejected as invalid; no script executes; no unhandled server error is exposed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BANK-ACCNAME-03-SCRIPT-IN-ACCOUNT-NAME-INERT.spec.ts`
- Notes: Manual: TC_BANK_ACCNAME_03.

### TC-SE-WIZ-BANK-ACCNAME-04-ACCOUNT-NAME-MAX-LENGTH-ENFORCED — Account Name cannot be longer than its limit of 50 characters
- Priority: Low
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Account Name: 300+ character string
- Steps:
  1. Enter an excessively long value (e.g., 300+ characters) in 'Account Name'
  2. Attempt to proceed
- Expected Result: Field enforces a sensible maximum length; validation error shown or input blocked beyond the limit
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BANK-ACCNAME-04-ACCOUNT-NAME-MAX-LENGTH-ENFORCED.spec.ts`
- Notes: Manual: TC_BANK_ACCNAME_04. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording)

### TC-SE-WIZ-BANK-NAME-01-VALID-BANK-NAME-ACCEPTED — A valid Bank Name is accepted with no validation error
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Bank Name: Emirates NBD
- Steps:
  1. Navigate to the step containing 'Bank Name'
  2. Enter a valid value
  3. Proceed / Save
- Expected Result: Value is accepted; no validation error is shown for 'Bank Name'
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BANK-NAME-01-VALID-BANK-NAME-ACCEPTED.spec.ts`
- Notes: Manual: TC_BANK_NAME_01.

### TC-SE-WIZ-BANK-NAME-02-EMPTY-BANK-NAME-REJECTED — An empty Bank Name shows a \
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Bank Name: (empty)
- Steps:
  1. Leave 'Bank Name' field empty
  2. Click 'Save and Proceed'
- Expected Result: Inline validation error shown: 'Bank Name is required'; user cannot proceed to the next step
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BANK-NAME-02-EMPTY-BANK-NAME-REJECTED.spec.ts`
- Notes: Manual: TC_BANK_NAME_02.

### TC-SE-WIZ-BANK-NAME-03-SCRIPT-IN-BANK-NAME-INERT — A script in Bank Name runs nothing and is never rendered as markup (it is stripped or rejected)
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Bank Name: <script>alert(1)</script>
- Steps:
  1. Enter a script/SQL injection payload in 'Bank Name'
  2. Attempt to proceed
- Expected Result: Input is sanitized/rejected as invalid; no script executes; no unhandled server error is exposed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BANK-NAME-03-SCRIPT-IN-BANK-NAME-INERT.spec.ts`
- Notes: Manual: TC_BANK_NAME_03.

### TC-SE-WIZ-BANK-NAME-04-BANK-NAME-MAX-LENGTH-ENFORCED — A very long text in Bank Name is handled without selecting anything or breaking the page
- Priority: Low
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Bank Name: 300+ character string
- Steps:
  1. Enter an excessively long value (e.g., 300+ characters) in 'Bank Name'
  2. Attempt to proceed
- Expected Result: Field enforces a sensible maximum length; validation error shown or input blocked beyond the limit
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BANK-NAME-04-BANK-NAME-MAX-LENGTH-ENFORCED.spec.ts`
- Notes: Manual: TC_BANK_NAME_04. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording)

### TC-SE-WIZ-BANK-ACCCUR-01-VALID-ACCOUNT-CURRENCY-ACCEPTED — A valid Account Currency is accepted with no validation error
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Account Currency: AED
- Steps:
  1. Click the 'Account Currency' dropdown
  2. Select a valid option
  3. Proceed / Save
- Expected Result: Selected value is accepted and retained; no validation error is shown
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BANK-ACCCUR-01-VALID-ACCOUNT-CURRENCY-ACCEPTED.spec.ts`
- Notes: Manual: TC_BANK_ACCCUR_01.

### TC-SE-WIZ-BANK-ACCCUR-02-EMPTY-ACCOUNT-CURRENCY-REJECTED — An empty Account Currency shows a \
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Account Currency: (unselected)
- Steps:
  1. Leave 'Account Currency' at its default/placeholder state
  2. Click 'Save and Proceed'
- Expected Result: Inline validation error shown: 'Account Currency is required'; user cannot proceed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BANK-ACCCUR-02-EMPTY-ACCOUNT-CURRENCY-REJECTED.spec.ts`
- Notes: Manual: TC_BANK_ACCCUR_02.

### TC-SE-WIZ-BANK-ACCCUR-03-ACCOUNT-CURRENCY-OPTIONS-COMPLETE — Account Currency offers its complete list of options with no duplicates or blanks
- Priority: Low
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Account Currency: full option list
- Steps:
  1. Click the 'Account Currency' dropdown
  2. Review the full list of available options
- Expected Result: All expected options are present, correctly spelled, and in a logical order (e.g., alphabetical)
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BANK-ACCCUR-03-ACCOUNT-CURRENCY-OPTIONS-COMPLETE.spec.ts`
- Notes: Manual: TC_BANK_ACCCUR_03. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording)

### TC-SE-WIZ-BANK-SETCUR-01-VALID-SETTLEMENT-CURRENCY-ACCEPTED — A valid Settlement Currency is accepted with no validation error
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Settlement Currency: AED
- Steps:
  1. Click the 'Settlement Currency' dropdown
  2. Select a valid option
  3. Proceed / Save
- Expected Result: Selected value is accepted and retained; no validation error is shown
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BANK-SETCUR-01-VALID-SETTLEMENT-CURRENCY-ACCEPTED.spec.ts`
- Notes: Manual: TC_BANK_SETCUR_01.

### TC-SE-WIZ-BANK-SETCUR-02-EMPTY-SETTLEMENT-CURRENCY-REJECTED — An empty Settlement Currency shows a \
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Settlement Currency: (unselected)
- Steps:
  1. Leave 'Settlement Currency' at its default/placeholder state
  2. Click 'Save and Proceed'
- Expected Result: Inline validation error shown: 'Settlement Currency is required'; user cannot proceed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BANK-SETCUR-02-EMPTY-SETTLEMENT-CURRENCY-REJECTED.spec.ts`
- Notes: Manual: TC_BANK_SETCUR_02.

### TC-SE-WIZ-BANK-SETCUR-03-SETTLEMENT-CURRENCY-OPTIONS-COMPLETE — Settlement Currency offers its complete list of options with no duplicates or blanks
- Priority: Low
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Settlement Currency: full option list
- Steps:
  1. Click the 'Settlement Currency' dropdown
  2. Review the full list of available options
- Expected Result: All expected options are present, correctly spelled, and in a logical order (e.g., alphabetical)
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BANK-SETCUR-03-SETTLEMENT-CURRENCY-OPTIONS-COMPLETE.spec.ts`
- Notes: Manual: TC_BANK_SETCUR_03. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording)

### TC-SE-WIZ-BANK-BRANCH-01-VALID-BANK-BRANCH-ACCEPTED — A valid Bank Branch is accepted with no validation error
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Bank Branch: Sheikh Zayed Road Branch
- Steps:
  1. Navigate to the step containing 'Bank Branch'
  2. Enter a valid value
  3. Proceed / Save
- Expected Result: Value is accepted; no validation error is shown for 'Bank Branch'
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BANK-BRANCH-01-VALID-BANK-BRANCH-ACCEPTED.spec.ts`
- Notes: Manual: TC_BANK_BRANCH_01.

### TC-SE-WIZ-BANK-BRANCH-02-EMPTY-BANK-BRANCH-REJECTED — An empty Bank Branch shows a \
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Bank Branch: (empty)
- Steps:
  1. Leave 'Bank Branch' field empty
  2. Click 'Save and Proceed'
- Expected Result: Inline validation error shown: 'Bank Branch is required'; user cannot proceed to the next step
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BANK-BRANCH-02-EMPTY-BANK-BRANCH-REJECTED.spec.ts`
- Notes: Manual: TC_BANK_BRANCH_02.

### TC-SE-WIZ-BANK-BRANCH-03-SCRIPT-IN-BANK-BRANCH-INERT — A script in Bank Branch runs nothing and is never rendered as markup (it is stripped or rejected)
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Bank Branch: <script>alert(1)</script>
- Steps:
  1. Enter a script/SQL injection payload in 'Bank Branch'
  2. Attempt to proceed
- Expected Result: Input is sanitized/rejected as invalid; no script executes; no unhandled server error is exposed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BANK-BRANCH-03-SCRIPT-IN-BANK-BRANCH-INERT.spec.ts`
- Notes: Manual: TC_BANK_BRANCH_03.

### TC-SE-WIZ-BANK-BRANCH-04-BANK-BRANCH-MAX-LENGTH-ENFORCED — Bank Branch cannot be longer than its limit of 100 characters
- Priority: Low
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Bank Branch: 300+ character string
- Steps:
  1. Enter an excessively long value (e.g., 300+ characters) in 'Bank Branch'
  2. Attempt to proceed
- Expected Result: Field enforces a sensible maximum length; validation error shown or input blocked beyond the limit
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BANK-BRANCH-04-BANK-BRANCH-MAX-LENGTH-ENFORCED.spec.ts`
- Notes: Manual: TC_BANK_BRANCH_04. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording)

### TC-SE-WIZ-BANK-EMIRATE-01-VALID-BANK-EMIRATE-ACCEPTED — A valid Bank Emirate is accepted with no validation error
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Bank Emirate: Dubai
- Steps:
  1. Click the 'Bank Emirate' dropdown
  2. Select a valid option
  3. Proceed / Save
- Expected Result: Selected value is accepted and retained; no validation error is shown
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BANK-EMIRATE-01-VALID-BANK-EMIRATE-ACCEPTED.spec.ts`
- Notes: Manual: TC_BANK_EMIRATE_01.

### TC-SE-WIZ-BANK-EMIRATE-02-EMPTY-BANK-EMIRATE-REJECTED — An empty Bank Emirate shows a \
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Bank Emirate: (unselected)
- Steps:
  1. Leave 'Bank Emirate' at its default/placeholder state
  2. Click 'Save and Proceed'
- Expected Result: Inline validation error shown: 'Bank Emirate is required'; user cannot proceed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BANK-EMIRATE-02-EMPTY-BANK-EMIRATE-REJECTED.spec.ts`
- Notes: Manual: TC_BANK_EMIRATE_02.

### TC-SE-WIZ-BANK-LETTER-U01-BANK-LETTER-CLEAN-FILE-ACCEPTED — A clean file is scanned and accepted for Bank Letter
- Priority: High
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: clean_bank_letter.pdf (within 1 MB)
- Steps:
  1. Navigate to the step containing 'Bank Letter'
  2. Select a clean file matching an allowed format (PDF, DOC, DOCX) within 1 MB
  3. Upload
- Expected Result: File passes the ClamAV scan with result 'Clean'; upload completes; file is accepted for this field
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BANK-LETTER-U01-BANK-LETTER-CLEAN-FILE-ACCEPTED.spec.ts`
- Notes: Manual: TC_BANK_LETTER_U01.

### TC-SE-WIZ-BANK-LETTER-U02-BANK-LETTER-REQUIRED — Bank Letter is mandatory: without a file the step cannot be completed
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Bank Letter: (no file uploaded)
- Steps:
  1. Leave 'Bank Letter' empty
  2. Click 'Save and Proceed'
- Expected Result: Validation error shown: 'Bank Letter is required'; user cannot proceed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BANK-LETTER-U02-BANK-LETTER-REQUIRED.spec.ts`
- Notes: Manual: TC_BANK_LETTER_U02.

### TC-SE-WIZ-BANK-LETTER-U03-BANK-LETTER-MALWARE-REJECTED — The EICAR test file is detected and rejected for Bank Letter with a clear message
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: eicar_test.pdf
- Steps:
  1. Prepare the EICAR test string as a .pdf file
  2. Upload it to 'Bank Letter'
- Expected Result: ClamAV detects the file as infected ('Eicar-Test-Signature'); upload is rejected with a clear, non-technical error message; file is not saved
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BANK-LETTER-U03-BANK-LETTER-MALWARE-REJECTED.spec.ts`
- Notes: Manual: TC_BANK_LETTER_U03.

### TC-SE-WIZ-BANK-LETTER-U04-BANK-LETTER-UNSUPPORTED-FORMAT-REJECTED — A file in an unsupported format (.exe) is rejected for Bank Letter with a message naming the allowed formats
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: unsupported_file.exe
- Steps:
  1. Select a file in a format not in the allowed list (PDF, DOC, DOCX)
  2. Attempt to upload to 'Bank Letter'
- Expected Result: Upload is rejected with a validation error indicating the allowed formats (PDF, DOC, DOCX)
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BANK-LETTER-U04-BANK-LETTER-UNSUPPORTED-FORMAT-REJECTED.spec.ts`
- Notes: Manual: TC_BANK_LETTER_U04.

### TC-SE-WIZ-BANK-LETTER-U05-BANK-LETTER-OVERSIZE-REJECTED — A file larger than 1 MB is rejected for Bank Letter with a size message
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: oversized_bank_letter.pdf (exceeds 1 MB)
- Steps:
  1. Select a file exceeding 1 MB
  2. Attempt to upload to 'Bank Letter'
- Expected Result: Upload is rejected with a validation error indicating the 1 MB size limit
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BANK-LETTER-U05-BANK-LETTER-OVERSIZE-REJECTED.spec.ts`
- Notes: Manual: TC_BANK_LETTER_U05.

### TC-SE-WIZ-BANK-LETTER-U06-BANK-LETTER-CORRUPT-FILE-REJECTED — A corrupted file is rejected for Bank Letter with a clear message
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: corrupted_bank_letter.pdf
- Steps:
  1. Prepare a deliberately corrupted file with a valid extension
  2. Upload it to 'Bank Letter'
- Expected Result: File is rejected with a clear error; no server crash or unhandled exception occurs
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BANK-LETTER-U06-BANK-LETTER-CORRUPT-FILE-REJECTED.spec.ts`
- Notes: Manual: TC_BANK_LETTER_U06.

### TC-SE-WIZ-BANK-ADD01-MULTIPLE-BANK-ACCOUNTS-LISTED — Two bank accounts are added and both are listed with all their details
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Account A: AED; Account B: USD
- Steps:
  1. Fill in valid bank account details
  2. Click 'Add Account'
  3. Repeat for a second account
  4. Verify both appear in the bank accounts table
- Expected Result: Both accounts are added and listed correctly in the table with all entered details
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BANK-ADD01-MULTIPLE-BANK-ACCOUNTS-LISTED.spec.ts`
- Notes: Manual: TC_BANK_ADD01.

### TC-SE-WIZ-BANK-MIN01-AT-LEAST-ONE-BANK-ACCOUNT-REQUIRED — With no bank account added the step cannot be completed and a message asks for one
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: No bank accounts added
- Steps:
  1. Do not add any bank account
  2. Attempt to click 'Save and Proceed'
- Expected Result: Validation error shown requiring at least one bank account to be added; user cannot proceed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BANK-MIN01-AT-LEAST-ONE-BANK-ACCOUNT-REQUIRED.spec.ts`
- Notes: Manual: TC_BANK_MIN01.

### Section: Account Admin Details

### TC-SE-WIZ-ADMIN-NAME-01-VALID-ADMIN-NAME-ACCEPTED — A valid Admin Name is accepted with no validation error
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Admin Name: Dinesh (existing) or a newly typed name
- Steps:
  1. Click the 'Admin Name' dropdown
  2. Select a valid option
  3. Proceed / Save
- Expected Result: Selected value is accepted and retained; no validation error is shown
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-ADMIN-NAME-01-VALID-ADMIN-NAME-ACCEPTED.spec.ts`
- Notes: Manual: TC_ADMIN_NAME_01.

### TC-SE-WIZ-ADMIN-NAME-02-EMPTY-ADMIN-NAME-REJECTED — An empty Admin Name shows a \
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Admin Name: (unselected)
- Steps:
  1. Leave 'Admin Name' at its default/placeholder state
  2. Click 'Save and Proceed'
- Expected Result: Inline validation error shown: 'Admin Name is required'; user cannot proceed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-ADMIN-NAME-02-EMPTY-ADMIN-NAME-REJECTED.spec.ts`
- Notes: Manual: TC_ADMIN_NAME_02.

### TC-SE-WIZ-ADMIN-MOBILE-01-VALID-ADMIN-MOBILE-NUMBER-ACCEPTED — A valid Admin Mobile Number is accepted with no validation error
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Admin Mobile Number: +971 501234567
- Steps:
  1. Select the correct country code
  2. Enter a valid mobile number
  3. Proceed / Save
- Expected Result: Value is accepted; no validation error is shown
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-ADMIN-MOBILE-01-VALID-ADMIN-MOBILE-NUMBER-ACCEPTED.spec.ts`
- Notes: Manual: TC_ADMIN_MOBILE_01.

### TC-SE-WIZ-ADMIN-MOBILE-02-EMPTY-ADMIN-MOBILE-NUMBER-REJECTED — An empty Admin Mobile Number shows a \
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Admin Mobile Number: (empty)
- Steps:
  1. Leave 'Admin Mobile Number' empty
  2. Click 'Save and Proceed'
- Expected Result: Inline validation error shown: 'Admin Mobile Number is required'; user cannot proceed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-ADMIN-MOBILE-02-EMPTY-ADMIN-MOBILE-NUMBER-REJECTED.spec.ts`
- Notes: Manual: TC_ADMIN_MOBILE_02.

### TC-SE-WIZ-ADMIN-MOBILE-03-INVALID-ADMIN-MOBILE-NUMBER-REJECTED — An invalid Admin Mobile Number (123 / 37845abc4) is rejected with a message and the step cannot be completed
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Admin Mobile Number: 123 or 37845abc4
- Steps:
  1. Enter a number that is too short, too long, or contains letters
  2. Attempt to proceed
- Expected Result: Validation error shown for the mobile number field; user cannot proceed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-ADMIN-MOBILE-03-INVALID-ADMIN-MOBILE-NUMBER-REJECTED.spec.ts`
- Notes: Manual: TC_ADMIN_MOBILE_03.

### TC-SE-WIZ-ADMIN-EIDNUM-01-VALID-EMIRATES-ID-NUMBER-ACCEPTED — A valid Emirates ID Number is accepted with no validation error
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Emirates ID Number: 784-1990-1234567-1
- Steps:
  1. Navigate to the step containing 'Emirates ID Number'
  2. Enter a valid value matching the expected format
  3. Proceed / Save
- Expected Result: Value is accepted; no validation error is shown for 'Emirates ID Number'
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-ADMIN-EIDNUM-01-VALID-EMIRATES-ID-NUMBER-ACCEPTED.spec.ts`
- Notes: Manual: TC_ADMIN_EIDNUM_01.

### TC-SE-WIZ-ADMIN-EIDNUM-02-EMPTY-EMIRATES-ID-NUMBER-REJECTED — An empty Emirates ID Number shows a \
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Emirates ID Number: (empty)
- Steps:
  1. Leave 'Emirates ID Number' field empty
  2. Click 'Save and Proceed'
- Expected Result: Inline validation error shown: 'Emirates ID Number is required'; user cannot proceed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-ADMIN-EIDNUM-02-EMPTY-EMIRATES-ID-NUMBER-REJECTED.spec.ts`
- Notes: Manual: TC_ADMIN_EIDNUM_02.

### TC-SE-WIZ-ADMIN-EIDNUM-03-INVALID-EMIRATES-ID-NUMBER-REJECTED — An invalid Emirates ID Number (784) is rejected with a message and the step cannot be completed
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Emirates ID Number: 784-XX-000
- Steps:
  1. Enter a value that does not match the expected format for 'Emirates ID Number' (e.g., 784-XX-000)
  2. Attempt to proceed
- Expected Result: Validation error shown indicating the expected format for 'Emirates ID Number'; user cannot proceed with invalid input
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-ADMIN-EIDNUM-03-INVALID-EMIRATES-ID-NUMBER-REJECTED.spec.ts`
- Notes: Manual: TC_ADMIN_EIDNUM_03. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording)

### TC-SE-WIZ-ADMIN-EIDNUM-04-DUPLICATE-EMIRATES-ID-NUMBER-REJECTED — A Emirates ID Number that is already used is rejected (needs a real save)
- Priority: Low
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Emirates ID Number: duplicate value
- Steps:
  1. Enter a value for 'Emirates ID Number' that is already registered/used elsewhere in the system
  2. Attempt to proceed
- Expected Result: Validation error shown if uniqueness is enforced for this field; otherwise value is accepted normally
- Automation script path: `source/web/chrome/specs/Supplier Entity/Not Executed/SE-WIZ-ADMIN-EIDNUM-04-DUPLICATE-EMIRATES-ID-NUMBER-REJECTED.spec.ts`
- Notes: Manual: TC_ADMIN_EIDNUM_04. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording) Blocked placeholder.

### TC-SE-WIZ-ADMIN-EIDCOPY-U01-EMIRATES-ID-COPY-CLEAN-FILE-ACCEPTED — A clean file is scanned and accepted for Emirates ID Copy
- Priority: High
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: clean_admin_eidcopy.pdf (within 1 MB)
- Steps:
  1. Navigate to the step containing 'Emirates ID Copy'
  2. Select a clean file matching an allowed format (PDF, JPG, JPEG, PNG, DOC, DOCX) within 1 MB
  3. Upload
- Expected Result: File passes the ClamAV scan with result 'Clean'; upload completes; file is accepted for this field
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-ADMIN-EIDCOPY-U01-EMIRATES-ID-COPY-CLEAN-FILE-ACCEPTED.spec.ts`
- Notes: Manual: TC_ADMIN_EIDCOPY_U01.

### TC-SE-WIZ-ADMIN-EIDCOPY-U02-EMIRATES-ID-COPY-REQUIRED — Emirates ID Copy is mandatory: without a file the step cannot be completed
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Emirates ID Copy: (no file uploaded)
- Steps:
  1. Leave 'Emirates ID Copy' empty
  2. Click 'Save and Proceed'
- Expected Result: Validation error shown: 'Emirates ID Copy is required'; user cannot proceed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-ADMIN-EIDCOPY-U02-EMIRATES-ID-COPY-REQUIRED.spec.ts`
- Notes: Manual: TC_ADMIN_EIDCOPY_U02.

### TC-SE-WIZ-ADMIN-EIDCOPY-U03-EMIRATES-ID-COPY-MALWARE-REJECTED — The EICAR test file is detected and rejected for Emirates ID Copy with a clear message
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: eicar_test.pdf
- Steps:
  1. Prepare the EICAR test string as a .pdf file
  2. Upload it to 'Emirates ID Copy'
- Expected Result: ClamAV detects the file as infected ('Eicar-Test-Signature'); upload is rejected with a clear, non-technical error message; file is not saved
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-ADMIN-EIDCOPY-U03-EMIRATES-ID-COPY-MALWARE-REJECTED.spec.ts`
- Notes: Manual: TC_ADMIN_EIDCOPY_U03.

### TC-SE-WIZ-ADMIN-EIDCOPY-U04-EMIRATES-ID-COPY-UNSUPPORTED-FORMAT-REJECTED — A file in an unsupported format (.exe) is rejected for Emirates ID Copy with a message naming the allowed formats
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: unsupported_file.exe
- Steps:
  1. Select a file in a format not in the allowed list (PDF, JPG, JPEG, PNG, DOC, DOCX)
  2. Attempt to upload to 'Emirates ID Copy'
- Expected Result: Upload is rejected with a validation error indicating the allowed formats (PDF, JPG, JPEG, PNG, DOC, DOCX)
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-ADMIN-EIDCOPY-U04-EMIRATES-ID-COPY-UNSUPPORTED-FORMAT-REJECTED.spec.ts`
- Notes: Manual: TC_ADMIN_EIDCOPY_U04.

### TC-SE-WIZ-ADMIN-EIDCOPY-U05-EMIRATES-ID-COPY-OVERSIZE-REJECTED — A file larger than 1 MB is rejected for Emirates ID Copy with a size message
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: oversized_admin_eidcopy.pdf (exceeds 1 MB)
- Steps:
  1. Select a file exceeding 1 MB
  2. Attempt to upload to 'Emirates ID Copy'
- Expected Result: Upload is rejected with a validation error indicating the 1 MB size limit
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-ADMIN-EIDCOPY-U05-EMIRATES-ID-COPY-OVERSIZE-REJECTED.spec.ts`
- Notes: Manual: TC_ADMIN_EIDCOPY_U05.

### TC-SE-WIZ-ADMIN-EIDCOPY-U06-EMIRATES-ID-COPY-CORRUPT-FILE-REJECTED — A corrupted file is rejected for Emirates ID Copy with a clear message
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: corrupted_admin_eidcopy.pdf
- Steps:
  1. Prepare a deliberately corrupted file with a valid extension
  2. Upload it to 'Emirates ID Copy'
- Expected Result: File is rejected with a clear error; no server crash or unhandled exception occurs
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-ADMIN-EIDCOPY-U06-EMIRATES-ID-COPY-CORRUPT-FILE-REJECTED.spec.ts`
- Notes: Manual: TC_ADMIN_EIDCOPY_U06.

### Section: Invoice Templates

### TC-SE-WIZ-INV-PDF-TEMPLATE-U01-INVOICE-PDF-TEMPLATE-CLEAN-FILE-ACCEPTED — A clean file is scanned and accepted for Invoice PDF Template
- Priority: High
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: clean_inv_pdf_template.pdf (within 1 MB)
- Steps:
  1. Navigate to the step containing 'Invoice PDF Template'
  2. Select a clean file matching an allowed format (PDF) within 1 MB
  3. Upload
- Expected Result: File passes the ClamAV scan with result 'Clean'; upload completes; file is accepted for this field
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-INV-PDF-TEMPLATE-U01-INVOICE-PDF-TEMPLATE-CLEAN-FILE-ACCEPTED.spec.ts`
- Notes: Manual: TC_INV_PDF_TEMPLATE_U01. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording)

### TC-SE-WIZ-INV-PDF-TEMPLATE-U03-INVOICE-PDF-TEMPLATE-MALWARE-REJECTED — The EICAR test file is detected and rejected for Invoice PDF Template with a clear message
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: eicar_test.pdf
- Steps:
  1. Prepare the EICAR test string as a .pdf file
  2. Upload it to 'Invoice PDF Template'
- Expected Result: ClamAV detects the file as infected ('Eicar-Test-Signature'); upload is rejected with a clear, non-technical error message; file is not saved
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-INV-PDF-TEMPLATE-U03-INVOICE-PDF-TEMPLATE-MALWARE-REJECTED.spec.ts`
- Notes: Manual: TC_INV_PDF_TEMPLATE_U03.

### TC-SE-WIZ-INV-PDF-TEMPLATE-U04-INVOICE-PDF-TEMPLATE-UNSUPPORTED-FORMAT-REJECTED — A file in an unsupported format (.exe) is rejected for Invoice PDF Template with a message naming the allowed formats
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: unsupported_file.exe
- Steps:
  1. Select a file in a format not in the allowed list (PDF)
  2. Attempt to upload to 'Invoice PDF Template'
- Expected Result: Upload is rejected with a validation error indicating the allowed formats (PDF)
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-INV-PDF-TEMPLATE-U04-INVOICE-PDF-TEMPLATE-UNSUPPORTED-FORMAT-REJECTED.spec.ts`
- Notes: Manual: TC_INV_PDF_TEMPLATE_U04.

### TC-SE-WIZ-INV-PDF-TEMPLATE-U05-INVOICE-PDF-TEMPLATE-OVERSIZE-REJECTED — A file larger than 1 MB is rejected for Invoice PDF Template with a size message
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: oversized_inv_pdf_template.pdf (exceeds 1 MB)
- Steps:
  1. Select a file exceeding 1 MB
  2. Attempt to upload to 'Invoice PDF Template'
- Expected Result: Upload is rejected with a validation error indicating the 1 MB size limit
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-INV-PDF-TEMPLATE-U05-INVOICE-PDF-TEMPLATE-OVERSIZE-REJECTED.spec.ts`
- Notes: Manual: TC_INV_PDF_TEMPLATE_U05.

### TC-SE-WIZ-INV-PDF-TEMPLATE-U06-INVOICE-PDF-TEMPLATE-CORRUPT-FILE-REJECTED — A corrupted file is rejected for Invoice PDF Template with a clear message
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: corrupted_inv_pdf_template.pdf
- Steps:
  1. Prepare a deliberately corrupted file with a valid extension
  2. Upload it to 'Invoice PDF Template'
- Expected Result: File is rejected with a clear error; no server crash or unhandled exception occurs
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-INV-PDF-TEMPLATE-U06-INVOICE-PDF-TEMPLATE-CORRUPT-FILE-REJECTED.spec.ts`
- Notes: Manual: TC_INV_PDF_TEMPLATE_U06.

### TC-SE-WIZ-INV-CSV-TEMPLATE-U01-INVOICE-CSV-TEMPLATE-CLEAN-FILE-ACCEPTED — A clean file is scanned and accepted for Invoice CSV Template
- Priority: High
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: clean_inv_csv_template.csv (within 1 MB)
- Steps:
  1. Navigate to the step containing 'Invoice CSV Template'
  2. Select a clean file matching an allowed format (CSV) within 1 MB
  3. Upload
- Expected Result: File passes the ClamAV scan with result 'Clean'; upload completes; file is accepted for this field
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-INV-CSV-TEMPLATE-U01-INVOICE-CSV-TEMPLATE-CLEAN-FILE-ACCEPTED.spec.ts`
- Notes: Manual: TC_INV_CSV_TEMPLATE_U01. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording)

### TC-SE-WIZ-INV-CSV-TEMPLATE-U03-INVOICE-CSV-TEMPLATE-MALWARE-REJECTED — The EICAR test file is detected and rejected for Invoice CSV Template with a clear message
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: eicar_test.csv
- Steps:
  1. Prepare the EICAR test string as a .csv file
  2. Upload it to 'Invoice CSV Template'
- Expected Result: ClamAV detects the file as infected ('Eicar-Test-Signature'); upload is rejected with a clear, non-technical error message; file is not saved
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-INV-CSV-TEMPLATE-U03-INVOICE-CSV-TEMPLATE-MALWARE-REJECTED.spec.ts`
- Notes: Manual: TC_INV_CSV_TEMPLATE_U03.

### TC-SE-WIZ-INV-CSV-TEMPLATE-U04-INVOICE-CSV-TEMPLATE-UNSUPPORTED-FORMAT-REJECTED — A file in an unsupported format (.exe) is rejected for Invoice CSV Template with a message naming the allowed formats
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: unsupported_file.exe
- Steps:
  1. Select a file in a format not in the allowed list (CSV)
  2. Attempt to upload to 'Invoice CSV Template'
- Expected Result: Upload is rejected with a validation error indicating the allowed formats (CSV)
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-INV-CSV-TEMPLATE-U04-INVOICE-CSV-TEMPLATE-UNSUPPORTED-FORMAT-REJECTED.spec.ts`
- Notes: Manual: TC_INV_CSV_TEMPLATE_U04.

### TC-SE-WIZ-INV-CSV-TEMPLATE-U05-INVOICE-CSV-TEMPLATE-OVERSIZE-REJECTED — A file larger than 1 MB is rejected for Invoice CSV Template with a size message
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: oversized_inv_csv_template.csv (exceeds 1 MB)
- Steps:
  1. Select a file exceeding 1 MB
  2. Attempt to upload to 'Invoice CSV Template'
- Expected Result: Upload is rejected with a validation error indicating the 1 MB size limit
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-INV-CSV-TEMPLATE-U05-INVOICE-CSV-TEMPLATE-OVERSIZE-REJECTED.spec.ts`
- Notes: Manual: TC_INV_CSV_TEMPLATE_U05.

### TC-SE-WIZ-INV-CSV-TEMPLATE-U06-INVOICE-CSV-TEMPLATE-CORRUPT-FILE-REJECTED — A corrupted file is rejected for Invoice CSV Template with a clear message
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: corrupted_inv_csv_template.csv
- Steps:
  1. Prepare a deliberately corrupted file with a valid extension
  2. Upload it to 'Invoice CSV Template'
- Expected Result: File is rejected with a clear error; no server crash or unhandled exception occurs
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-INV-CSV-TEMPLATE-U06-INVOICE-CSV-TEMPLATE-CORRUPT-FILE-REJECTED.spec.ts`
- Notes: Manual: TC_INV_CSV_TEMPLATE_U06.

### TC-SE-WIZ-INVTEMP-INJ01-CSV-FORMULA-INJECTION-BLOCKED — A CSV formula/command injection payload is sanitised or rejected with a warning
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: invoice_template_injection.csv
- Steps:
  1. Prepare a CSV file with a cell containing a formula-injection payload (e.g., a cell starting with '=', '+', '-', or '@')
  2. Upload it as the Invoice CSV Template
- Expected Result: System sanitizes/escapes the payload before storage, or rejects the file with a validation warning about unsafe cell content
- Automation script path: `source/web/chrome/specs/Supplier Entity/Not Executed/SE-WIZ-INVTEMP-INJ01-CSV-FORMULA-INJECTION-BLOCKED.spec.ts`
- Notes: Manual: TC_INVTEMP_INJ01. Blocked placeholder.

### Section: Terms & Conditions

### TC-SE-WIZ-TNC-01-ACCEPT-TERMS-AND-SUBMIT — Accepting the Terms & Conditions and pressing Submit Onboarding sends a complete (non-draft) submission
- Priority: High
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: N/A
- Steps:
  1. Navigate to the Terms & Conditions step
  2. Read/scroll through the terms
  3. Check the acceptance checkbox
  4. Click 'Save and Proceed'
- Expected Result: Terms are accepted; user proceeds to the next step (Compliance)
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-TNC-01-ACCEPT-TERMS-AND-SUBMIT.spec.ts`
- Notes: Manual: TC_TNC_01.

### TC-SE-WIZ-TNC-02-SUBMIT-WITHOUT-TERMS-BLOCKED — Submit Onboarding without accepting the Terms & Conditions is blocked with a message
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: N/A
- Steps:
  1. Navigate to the Terms & Conditions step
  2. Leave the acceptance checkbox unchecked
  3. Click 'Save and Proceed'
- Expected Result: Validation error/message shown requiring acceptance; user cannot proceed until the checkbox is checked
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-TNC-02-SUBMIT-WITHOUT-TERMS-BLOCKED.spec.ts`
- Notes: Manual: TC_TNC_02.

### TC-SE-WIZ-TNC-03-TERMS-CONTENT-READABLE — The Terms & Conditions and Privacy Policy content opens and is readable
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: N/A
- Steps:
  1. Click to expand/view the full Terms & Conditions text or linked document
- Expected Result: Full terms content is displayed/opens correctly without broken links or missing content
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-TNC-03-TERMS-CONTENT-READABLE.spec.ts`
- Notes: Manual: TC_TNC_03.

### TC-SE-WIZ-TNC-04-TERMS-ACCEPTANCE-KEPT — The accepted Terms & Conditions stay accepted after going back and forward
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: N/A
- Steps:
  1. Accept Terms & Conditions and proceed
  2. Click 'Previous' to return to this step
  3. Observe checkbox state
- Expected Result: The acceptance checkbox remains checked/retained; the user is not forced to re-accept unnecessarily
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-TNC-04-TERMS-ACCEPTANCE-KEPT.spec.ts`
- Notes: Manual: TC_TNC_04.

### Section: Compliance

### TC-SE-WIZ-COMP-01-COMPLETE-DECLARATIONS-PROCEED — Answering all compliance declarations lets the user proceed to Review & Submit
- Priority: High
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: All compliance fields completed
- Steps:
  1. Navigate to the Compliance step
  2. Complete all mandatory compliance questions/declarations or uploads
  3. Click 'Save and Proceed'
- Expected Result: Compliance step is marked complete; user proceeds to the Review step
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-COMP-01-COMPLETE-DECLARATIONS-PROCEED.spec.ts`
- Notes: Manual: TC_COMP_01. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording) — exact compliance fields/questions were not clearly visible in the recording

### TC-SE-WIZ-COMP-02-INCOMPLETE-DECLARATIONS-BLOCKED — With the compliance declarations unanswered the step cannot be completed and a message says why
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Incomplete compliance section
- Steps:
  1. Leave one or more mandatory compliance items incomplete
  2. Click 'Save and Proceed'
- Expected Result: Validation error shown; user cannot proceed until all mandatory compliance items are completed
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-COMP-02-INCOMPLETE-DECLARATIONS-BLOCKED.spec.ts`
- Notes: Manual: TC_COMP_02. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording)

### TC-SE-WIZ-COMP-03-STEPPER-ICON-COMPLETED — The Compliance step shows a completed indicator in the stepper once its declarations are answered
- Priority: Low
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: N/A
- Steps:
  1. Complete the Compliance step
  2. Observe the stepper icon for 'Compliance'
- Expected Result: Stepper icon updates to a 'completed' state (e.g., green check) once all mandatory compliance items are filled
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-COMP-03-STEPPER-ICON-COMPLETED.spec.ts`
- Notes: Manual: TC_COMP_03.

### Section: Review & Submit

### TC-SE-WIZ-REVIEW-01-REVIEW-SHOWS-ALL-DATA — The Review & Submit page shows the data entered in every step
- Priority: High
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Distinct test values per step
- Steps:
  1. Complete all onboarding steps with distinct, identifiable values
  2. Navigate to the Review step
  3. Compare displayed data against what was entered in each step
- Expected Result: All entered data (Business Info, Commercial License, Articles of Association, Stakeholders, Authorized Signatory, Bank Accounts, Account Admin, Invoice Templates, Terms & Conditions, Compliance) is accurately reflected on the Review screen with no data loss or mismatch
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-REVIEW-01-REVIEW-SHOWS-ALL-DATA.spec.ts`
- Notes: Manual: TC_REVIEW_01.

### TC-SE-WIZ-REVIEW-02-EDIT-LINKS-OPEN-RIGHT-STEP — Each Edit link on the Review page opens its own step
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: N/A
- Steps:
  1. On the Review screen, click the Edit link/icon for a specific section (e.g., Bank Account Details)
  2. Observe which step opens
- Expected Result: Clicking Edit for a section navigates directly back to that specific step, not a different one, and allows correction
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-REVIEW-02-EDIT-LINKS-OPEN-RIGHT-STEP.spec.ts`
- Notes: Manual: TC_REVIEW_02.

### TC-SE-WIZ-REVIEW-03-EDITED-VALUE-UPDATES-REVIEW — A value edited from the Review page shows updated on the Review page again
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Updated Bank Branch value
- Steps:
  1. From Review, edit a value in any step (e.g., change Bank Branch)
  2. Save and return to Review
- Expected Result: Review screen reflects the updated value correctly without requiring a full page reload or losing other data
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-REVIEW-03-EDITED-VALUE-UPDATES-REVIEW.spec.ts`
- Notes: Manual: TC_REVIEW_03.

### TC-SE-WIZ-REVIEW-04-INCOMPLETE-STEP-BLOCKS-SUBMIT — An incomplete mandatory step cannot be passed on the way back to submitting
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: One incomplete mandatory step
- Steps:
  1. Leave one mandatory step incomplete (e.g., skip a mandatory upload)
  2. Attempt to reach and click Final Submit on the Review screen
- Expected Result: Submission is blocked; user is redirected to or clearly notified of the incomplete step before Submit becomes available
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-REVIEW-04-INCOMPLETE-STEP-BLOCKS-SUBMIT.spec.ts`
- Notes: Manual: TC_REVIEW_04.

### TC-SE-WIZ-REVIEW-05-FINAL-SUBMIT-BLOCKED — A complete onboarding submits successfully and shows a confirmation
- Priority: High
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: All steps complete
- Steps:
  1. Complete all mandatory steps validly
  2. Click Final Submit on the Review screen
- Expected Result: Submission succeeds; a confirmation message/screen is displayed (e.g., 'Your application has been submitted for review'); onboarding status updates accordingly
- Automation script path: `source/web/chrome/specs/Supplier Entity/Not Executed/SE-WIZ-REVIEW-05-FINAL-SUBMIT-BLOCKED.spec.ts`
- Notes: Manual: TC_REVIEW_05. Blocked placeholder.

### Section: Onboarding - Stepper & Progress

### TC-SE-WIZ-STEP-01-PERCENTAGE-INCREASES — The profile completion percentage rises with every completed step and reaches 100% at Review & Submit
- Priority: High
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Complete steps sequentially
- Steps:
  1. Note the profile completion percentage at the start (0% or initial value)
  2. Complete each step one at a time
  3. Observe the percentage after each step
- Expected Result: Profile completion percentage increases by a consistent, correct increment after each step is completed, reaching 100% only once all mandatory steps are done
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-STEP-01-PERCENTAGE-INCREASES.spec.ts`
- Notes: Manual: TC_STEP_01. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording) — confirm exact percentage weighting per step with BA/Dev

### TC-SE-WIZ-STEP-02-ICONS-SHOW-STATES — The stepper shows one current step, completed steps and pending steps differently
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: N/A
- Steps:
  1. Progress through several onboarding steps
  2. Observe the stepper icons for completed, current, and upcoming steps
- Expected Result: Completed steps show a distinct completed indicator (e.g., green check), the current step is clearly highlighted, and upcoming steps are visually distinguished as pending
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-STEP-02-ICONS-SHOW-STATES.spec.ts`
- Notes: Manual: TC_STEP_02.

### TC-SE-WIZ-STEP-03-SAVE-BLOCKED-UNTIL-VALID — Save and Proceed does not move on while one mandatory field is invalid, and nothing already typed is lost
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: One invalid/incomplete mandatory field
- Steps:
  1. Leave a mandatory field incomplete or invalid in the current step
  2. Attempt to click 'Save and Proceed'
- Expected Result: Save and Proceed is blocked or shows validation errors; user remains on the current step until corrected
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-STEP-03-SAVE-BLOCKED-UNTIL-VALID.spec.ts`
- Notes: Manual: TC_STEP_03.

### TC-SE-WIZ-STEP-04-PREVIOUS-KEEPS-DATA — Previous returns to the earlier step with the data and files still there
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: N/A
- Steps:
  1. Complete Step 2 with valid data and proceed to Step 3
  2. Click 'Previous' to return to Step 2
  3. Verify data
- Expected Result: All previously entered data in Step 2 is intact and editable when navigating back
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-STEP-04-PREVIOUS-KEEPS-DATA.spec.ts`
- Notes: Manual: TC_STEP_04.

### TC-SE-WIZ-STEP-05-URL-CANNOT-SKIP-AHEAD — Opening the onboarding address directly never skips ahead of the first incomplete step
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: URL for a later onboarding step
- Steps:
  1. While on an early incomplete step, attempt to directly navigate to a later step's URL/route
- Expected Result: Direct navigation is blocked or redirects back to the correct current step; users cannot skip ahead of incomplete mandatory steps
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-STEP-05-URL-CANNOT-SKIP-AHEAD.spec.ts`
- Notes: Manual: TC_STEP_05.

### TC-SE-WIZ-STEP-06-STEPPER-BACK-NAVIGATION — A completed step can be reopened from the stepper without losing data
- Priority: Low
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: N/A
- Steps:
  1. Complete several steps
  2. Click on an earlier completed step directly in the stepper (not using Previous)
- Expected Result: User can freely navigate to any previously completed step by clicking it in the stepper, without losing data
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-STEP-06-STEPPER-BACK-NAVIGATION.spec.ts`
- Notes: Manual: TC_STEP_06.

### Section: Onboarding - Save as Draft & Resume

### TC-SE-WIZ-DRAFT-01-DRAFT-AND-RESUME-01-BLOCKED — Complete three steps, log out and resume at the next incomplete step with the data intact
- Priority: High
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: 3 steps completed with distinct, identifiable test values
- Steps:
  1. Login and complete exactly 3 onboarding steps (e.g., Business Info, Commercial License, Articles of Association) with valid data
  2. Log out (or close the session) without completing further steps
  3. Log back in with the same account
- Expected Result: User is navigated directly back into the onboarding flow at the 4th step (the next incomplete one); all data entered in the first 3 steps is correctly pre-filled and intact
- Automation script path: `source/web/chrome/specs/Supplier Entity/Not Executed/SE-WIZ-DRAFT-01-DRAFT-AND-RESUME-01-BLOCKED.spec.ts`
- Notes: Manual: TC_DRAFT_01. Manual remark: This is the key save-as-draft scenario explicitly requested — treat as highest priority for execution Blocked placeholder.

### TC-SE-WIZ-DRAFT-02-DRAFT-AND-RESUME-02-BLOCKED — A partially filled step behaves consistently on resume
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Partially filled step (e.g., 2 of 5 fields filled)
- Steps:
  1. Start filling a step but do not complete all mandatory fields or click 'Save and Proceed'
  2. Log out and log back in
- Expected Result: System either retains the partially entered data for that in-progress step, or clearly restarts that specific step empty — behaviour should be consistent and documented, not silently inconsistent
- Automation script path: `source/web/chrome/specs/Supplier Entity/Not Executed/SE-WIZ-DRAFT-02-DRAFT-AND-RESUME-02-BLOCKED.spec.ts`
- Notes: Manual: TC_DRAFT_02. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording) Blocked placeholder.

### TC-SE-WIZ-DRAFT-03-DRAFT-AND-RESUME-03-BLOCKED — Uploaded files are still attached after resuming in a new session
- Priority: High
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Previously uploaded Business Logo/Commercial License file
- Steps:
  1. Upload a file successfully in one of the first 3 steps
  2. Log out and log back in
  3. Navigate to that step
- Expected Result: The previously uploaded file is still shown as attached (e.g., filename/thumbnail visible); the user is not required to re-upload it
- Automation script path: `source/web/chrome/specs/Supplier Entity/Not Executed/SE-WIZ-DRAFT-03-DRAFT-AND-RESUME-03-BLOCKED.spec.ts`
- Notes: Manual: TC_DRAFT_03. Blocked placeholder.

### TC-SE-WIZ-DRAFT-04-DRAFT-AND-RESUME-04-BLOCKED — Resuming does not duplicate stakeholders or bank accounts
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Previously added stakeholder/bank account entries
- Steps:
  1. Add a stakeholder or bank account and save
  2. Log out and log back in
  3. Navigate to the Stakeholder/Bank Account step
- Expected Result: Previously added entries appear exactly once in the table; no duplicates are created on resume
- Automation script path: `source/web/chrome/specs/Supplier Entity/Not Executed/SE-WIZ-DRAFT-04-DRAFT-AND-RESUME-04-BLOCKED.spec.ts`
- Notes: Manual: TC_DRAFT_04. Blocked placeholder.

### TC-SE-WIZ-DRAFT-05-DRAFT-AND-RESUME-05-BLOCKED — Another user logging in never sees this user's draft
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: User A's partial onboarding data; User B's login
- Steps:
  1. Complete partial onboarding as User A
  2. Log out
  3. Log in as a different, unrelated User B
- Expected Result: User B sees only their own onboarding state (empty or their own prior progress); User A's data is never shown to User B
- Automation script path: `source/web/chrome/specs/Supplier Entity/Not Executed/SE-WIZ-DRAFT-05-DRAFT-AND-RESUME-05-BLOCKED.spec.ts`
- Notes: Manual: TC_DRAFT_05. Blocked placeholder.

### TC-SE-WIZ-DRAFT-06-DRAFT-AND-RESUME-06-BLOCKED — The draft resumes at the right step after a long period of inactivity
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: 3 steps completed; extended time gap before resume
- Steps:
  1. Complete 3 steps and log out
  2. Wait a significant period (e.g., simulate several days later)
  3. Log back in
- Expected Result: Draft data and correct resume step are still intact regardless of the time elapsed, unless a specific draft-expiry policy is defined
- Automation script path: `source/web/chrome/specs/Supplier Entity/Not Executed/SE-WIZ-DRAFT-06-DRAFT-AND-RESUME-06-BLOCKED.spec.ts`
- Notes: Manual: TC_DRAFT_06. Manual remark: Assumed — confirm exact validation rule/format with BA/Dev (not fully visible in recording) — confirm whether draft data has any expiry policy Blocked placeholder.

### TC-SE-WIZ-DRAFT-07-DRAFT-AND-RESUME-07-BLOCKED — A browser refresh in the middle of a step keeps the steps already saved
- Priority: Medium
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: N/A
- Steps:
  1. Complete 2 steps
  2. On the 3rd step, refresh the browser before proceeding
- Expected Result: The first 2 completed steps remain saved and intact after refresh; only unsaved changes on the current step may be lost, which should be made clear to the user
- Automation script path: `source/web/chrome/specs/Supplier Entity/Not Executed/SE-WIZ-DRAFT-07-DRAFT-AND-RESUME-07-BLOCKED.spec.ts`
- Notes: Manual: TC_DRAFT_07. Blocked placeholder.

### TC-SE-WIZ-DRAFT-08-DRAFT-AND-RESUME-08-BLOCKED — Resuming lands on the next incomplete step wherever the user stopped
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step. Nothing is saved in UAT.
- Test Data: Various stopping points across the 8+ steps
- Steps:
  1. Repeat the save-as-draft-and-resume scenario stopping at different steps (e.g., after Step 1 only, after Step 5, after Step 8)
  2. Log out and log back in each time
- Expected Result: Regardless of which step the user stopped at, resuming always lands them on the correct next incomplete step with prior data intact — behaviour is consistent across all steps, not just the 3-step case explicitly mentioned
- Automation script path: `source/web/chrome/specs/Supplier Entity/Not Executed/SE-WIZ-DRAFT-08-DRAFT-AND-RESUME-08-BLOCKED.spec.ts`
- Notes: Manual: TC_DRAFT_08. Blocked placeholder.

## Added by the live-UI reviews (2026-10-14): 167 more scenarios

Two review passes compared the Entity page, the Add New Entity pop-up and the onboarding wizard (the new Add Entity page, every step) with the live UAT screens and added what the manual suite did not have: limits, spaces-only values, mandatory markers and labels, file replace / clear, server and session failures, keyboard, mobile, data robustness and the boxes the manual suite never covered. Each has one script. They are not in the traceability table above because they have no manual case.

### Section: Entity page (added by the live-UI reviews 2026-10-14)

### TC-SE-ENT-API-01-LIST-FAILURE-SHOWS-ERROR-NOT-EMPTY-STATE — When the entity list cannot be loaded the page shows an error message, not "No Entities found"
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, Entity page open (the account has 3 entities). Nothing is created or changed in UAT.
- Test Data: Entity list answered with HTTP 500
- Steps:
  1. Make the list request fail (simulated locally).
  2. Open the Entity page.
  3. Read the page text.
- Expected Result: When the entity list cannot be loaded the page shows an error message, not "No Entities found".
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ENT-API-01-LIST-FAILURE-SHOWS-ERROR-NOT-EMPTY-STATE.spec.ts`
- Notes: Known defect KI-SE-006: the script asserts the correct behaviour and fails until fixed.

### TC-SE-ENT-CARD-10-DATES-AND-CONTACTS-ARE-VALID — Created, Updated and Assigned dates are real dates, contact e-mails are well formed and no value is broken
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, Entity page open (the account has 3 entities). Nothing is created or changed in UAT.
- Test Data: First card
- Steps:
  1. Open the first card.
  2. Read Created, Updated and Assigned dates and the contact e-mails.
  3. Check they are real and well formed.
- Expected Result: Created, Updated and Assigned dates are real dates, contact e-mails are well formed and no value is broken.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ENT-CARD-10-DATES-AND-CONTACTS-ARE-VALID.spec.ts`
- Notes: 

### TC-SE-ENT-EYE-02-EVERY-MASKED-VALUE-CAN-BE-REVEALED — Every masked value on the first card can be revealed and masked again
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, Entity page open (the account has 3 entities). Nothing is created or changed in UAT.
- Test Data: All eye icons of the first card
- Steps:
  1. Click each eye icon in turn.
  2. Check the value is revealed and masked again.
- Expected Result: Every masked value on the first card can be revealed and masked again.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ENT-EYE-02-EVERY-MASKED-VALUE-CAN-BE-REVEALED.spec.ts`
- Notes: 

### TC-SE-ENT-EYE-03-REVEAL-FAILURE-KEEPS-VALUE-MASKED — When revealing a value fails the value stays masked, a message is shown and the page keeps working
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, Entity page open (the account has 3 entities). Nothing is created or changed in UAT.
- Test Data: Reveal request answered with HTTP 500
- Steps:
  1. Make the reveal request fail (simulated locally).
  2. Click an eye icon.
  3. Check the value, the message and the page.
- Expected Result: When revealing a value fails the value stays masked, a message is shown and the page keeps working.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ENT-EYE-03-REVEAL-FAILURE-KEEPS-VALUE-MASKED.spec.ts`
- Notes: 

### TC-SE-ENT-GUARD-01-SIGNED-OUT-VISIT-REDIRECTS-TO-LOGIN — Opening the Entity page without being signed in goes to the login page and shows no entity data
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, Entity page open (the account has 3 entities). Nothing is created or changed in UAT.
- Test Data: No session
- Steps:
  1. Open /entity in a browser with no login.
  2. Check the page that loads.
- Expected Result: Opening the Entity page without being signed in goes to the login page and shows no entity data.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ENT-GUARD-01-SIGNED-OUT-VISIT-REDIRECTS-TO-LOGIN.spec.ts`
- Notes: 

### TC-SE-ENT-HDR-01-PAGE-HEADER-AND-SIDEBAR-SHOW-CONTEXT — The Entity page header shows the page name, the Add Entity button and the currency, and the sidebar shows the signed-in entity with Change Entity
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, Entity page open (the account has 3 entities). Nothing is created or changed in UAT.
- Test Data: See the script
- Steps:
  1. Open the Entity page.
  2. Read the header, the sidebar and the browser tab title.
- Expected Result: The Entity page header shows the page name, the Add Entity button and the currency, and the sidebar shows the signed-in entity with Change Entity.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ENT-HDR-01-PAGE-HEADER-AND-SIDEBAR-SHOW-CONTEXT.spec.ts`
- Notes: UI ground truth captured 2026-10-14.

### TC-SE-ENT-MASK-01-SENSITIVE-VALUES-MASKED-BY-DEFAULT — Licence number, mobile, date of birth, ID number and bank details are masked when the page loads, each with an eye icon
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, Entity page open (the account has 3 entities). Nothing is created or changed in UAT.
- Test Data: First card
- Steps:
  1. Open the Entity page.
  2. Read every sensitive value on the first card.
- Expected Result: Licence number, mobile, date of birth, ID number and bank details are masked when the page loads, each with an eye icon.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ENT-MASK-01-SENSITIVE-VALUES-MASKED-BY-DEFAULT.spec.ts`
- Notes: 

### TC-SE-ENT-MOCK-01-SCRIPT-IN-ENTITY-NAME-INERT — A business name that contains HTML or a script is shown as plain text on the entity card and runs nothing
- Priority: Medium
- Type: Edge
- Preconditions: Supplier logged in, Entity page open (the account has 3 entities). Nothing is created or changed in UAT.
- Test Data: See the script
- Steps:
  1. Make the entity list return a name with HTML and a script (simulated locally).
  2. Open the Entity page.
  3. Watch for dialogs, injected elements and errors.
- Expected Result: A business name that contains HTML or a script is shown as plain text on the entity card and runs nothing.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ENT-MOCK-01-SCRIPT-IN-ENTITY-NAME-INERT.spec.ts`
- Notes: The list answer is changed locally (names only); nothing is written.

### TC-SE-ENT-MOCK-02-TWELVE-ENTITIES-ALL-LISTED-AND-COUNTED — An account with 12 entities lists 12 numbered cards and the Total Businesses tile reads 12
- Priority: Medium
- Type: Edge
- Preconditions: Supplier logged in, Entity page open (the account has 3 entities). Nothing is created or changed in UAT.
- Test Data: See the script
- Steps:
  1. Make the entity list return 12 entities (simulated locally).
  2. Open the Entity page.
  3. Count the cards and read the Total Businesses tile.
- Expected Result: An account with 12 entities lists 12 numbered cards and the Total Businesses tile reads 12.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ENT-MOCK-02-TWELVE-ENTITIES-ALL-LISTED-AND-COUNTED.spec.ts`
- Notes: The list answer is repeated locally; nothing is written.

### TC-SE-ENT-MOCK-03-VERY-LONG-ENTITY-NAME-KEEPS-LAYOUT — A business name of 200 characters without spaces does not push the Entity page sideways
- Priority: Medium
- Type: Edge
- Preconditions: Supplier logged in, Entity page open (the account has 3 entities). Nothing is created or changed in UAT.
- Test Data: See the script
- Steps:
  1. Make the first entity name 200 characters without spaces (simulated locally).
  2. Open the Entity page.
  3. Check for sideways scrolling.
- Expected Result: A business name of 200 characters without spaces does not push the Entity page sideways.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ENT-MOCK-03-VERY-LONG-ENTITY-NAME-KEEPS-LAYOUT.spec.ts`
- Notes: The list answer is changed locally (name only).

### TC-SE-ENT-MOCK-04-CARD-WITHOUT-BANKS-STAKEHOLDERS-DOCUMENTS-SHOWS-CLEAN-PAGE — A card with no bank accounts, no stakeholders and no documents opens without errors and without "undefined" or "null" text
- Priority: Medium
- Type: Edge
- Preconditions: Supplier logged in, Entity page open (the account has 3 entities). Nothing is created or changed in UAT.
- Test Data: See the script
- Steps:
  1. Empty the stakeholders, bank accounts and documents of the first entity (simulated locally).
  2. Open the Entity page and expand the first card.
  3. Read the card text.
- Expected Result: A card with no bank accounts, no stakeholders and no documents opens without errors and without "undefined" or "null" text.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ENT-MOCK-04-CARD-WITHOUT-BANKS-STAKEHOLDERS-DOCUMENTS-SHOWS-CLEAN-PAGE.spec.ts`
- Notes: The list answer is changed locally (the three lists emptied).

### TC-SE-ENT-REFRESH-01-REFRESH-KEEPS-LIST-AND-TILES — Refreshing the Entity page keeps the user signed in with the same tiles and entity cards
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, Entity page open (the account has 3 entities). Nothing is created or changed in UAT.
- Test Data: Browser refresh
- Steps:
  1. Open the Entity page and note the tiles and cards.
  2. Refresh the browser.
  3. Compare.
- Expected Result: Refreshing the Entity page keeps the user signed in with the same tiles and entity cards.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ENT-REFRESH-01-REFRESH-KEEPS-LIST-AND-TILES.spec.ts`
- Notes: 

### TC-SE-ENT-RESP-01-PAGE-FITS-MOBILE-SCREEN — On a phone-sized screen the Entity page has no sideways scroll, a menu button, the Add Entity button and cards that fit the width
- Priority: Medium
- Type: Edge
- Preconditions: Supplier logged in, Entity page open (the account has 3 entities). Nothing is created or changed in UAT.
- Test Data: Screen 390 x 844
- Steps:
  1. Open the Entity page on a phone-sized screen.
  2. Check scrolling, the menu button, Add Entity and the cards.
- Expected Result: On a phone-sized screen the Entity page has no sideways scroll, a menu button, the Add Entity button and cards that fit the width.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ENT-RESP-01-PAGE-FITS-MOBILE-SCREEN.spec.ts`
- Notes: 

### TC-SE-ENT-SELECT-01-ENTITY-SELECTION-LISTS-ENTITIES-WITH-STATUS — The Entity Selection pop-up lists each entity with its role and approval status, and the Approved count matches the Approved tile
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, Entity page open (the account has 3 entities). Nothing is created or changed in UAT.
- Test Data: Change Entity
- Steps:
  1. Click Change Entity at the bottom of the left menu.
  2. Read each entity row.
  3. Compare the Approved count with the Approved tile.
- Expected Result: The Entity Selection pop-up lists each entity with its role and approval status, and the Approved count matches the Approved tile.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ENT-SELECT-01-ENTITY-SELECTION-LISTS-ENTITIES-WITH-STATUS.spec.ts`
- Notes: 

### TC-SE-ENT-SELECT-02-SELECTION-REGION-TABS-FILTER-LIST — The region tabs in Entity Selection filter the list and an empty region says so
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, Entity page open (the account has 3 entities). Nothing is created or changed in UAT.
- Test Data: Region tabs
- Steps:
  1. Open Entity Selection.
  2. Click each region tab.
  3. Check the list and the empty-region message.
- Expected Result: The region tabs in Entity Selection filter the list and an empty region says so.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ENT-SELECT-02-SELECTION-REGION-TABS-FILTER-LIST.spec.ts`
- Notes: 

### TC-SE-ENT-SELECT-03-ADD-NEW-ENTITY-IN-SELECTION-OPENS-POPUP — The Add New Entity button inside Entity Selection opens the Add New Entity pop-up
- Priority: High
- Type: Positive
- Preconditions: Supplier logged in, Entity page open (the account has 3 entities). Nothing is created or changed in UAT.
- Test Data: Add New Entity in Entity Selection
- Steps:
  1. Open Entity Selection.
  2. Click Add New Entity.
  3. Check the pop-up that opens.
- Expected Result: The Add New Entity button inside Entity Selection opens the Add New Entity pop-up.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ENT-SELECT-03-ADD-NEW-ENTITY-IN-SELECTION-OPENS-POPUP.spec.ts`
- Notes: Known defect KI-SE-007: the script asserts the correct behaviour and fails until fixed.

### TC-SE-ENT-SESSION-01-EXPIRED-SESSION-SENDS-USER-TO-LOGIN — When the list request answers 401 (session expired) the Entity page sends the user to the login page
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, Entity page open (the account has 3 entities). Nothing is created or changed in UAT.
- Test Data: See the script
- Steps:
  1. Make the entity list answer HTTP 401 (simulated locally).
  2. Open the Entity page.
  3. Check the page that loads.
- Expected Result: When the list request answers 401 (session expired) the Entity page sends the user to the login page.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ENT-SESSION-01-EXPIRED-SESSION-SENDS-USER-TO-LOGIN.spec.ts`
- Notes: The 401 is simulated locally; the real session is untouched.

### TC-SE-ENT-TOGGLE-01-CARD-HEADER-COLLAPSES-AND-EXPANDS — The first entity card starts open, the others closed, and a click on the header collapses and expands a card
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, Entity page open (the account has 3 entities). Nothing is created or changed in UAT.
- Test Data: Card headers
- Steps:
  1. Open the Entity page and note which cards are open.
  2. Click a card header twice.
- Expected Result: The first entity card starts open, the others closed, and a click on the header collapses and expands a card.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ENT-TOGGLE-01-CARD-HEADER-COLLAPSES-AND-EXPANDS.spec.ts`
- Notes: 

### TC-SE-ENT-TOGGLE-02-SEVERAL-CARDS-CAN-BE-OPEN-TOGETHER — Opening a second or third card does not close the first, and closing one leaves the others as they are
- Priority: Medium
- Type: Edge
- Preconditions: Supplier logged in, Entity page open (the account has 3 entities). Nothing is created or changed in UAT.
- Test Data: Three cards
- Steps:
  1. Open the second and third cards.
  2. Close one.
  3. Check the others.
- Expected Result: Opening a second or third card does not close the first, and closing one leaves the others as they are.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ENT-TOGGLE-02-SEVERAL-CARDS-CAN-BE-OPEN-TOGETHER.spec.ts`
- Notes: 

### Section: Add New Entity pop-up (added by the live-UI reviews 2026-10-14)

### TC-SE-ADDENT-A11Y-01-POPUP-IS-A-MODAL-DIALOG — The Add New Entity pop-up is a modal dialog (role dialog, aria-modal) that closes with Esc and returns the user to the Entity page
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, Add New Entity pop-up open. Nothing is created in UAT (the pop-up only stores a browser draft).
- Test Data: See the script
- Steps:
  1. Open Add New Entity.
  2. Read the dialog attributes.
  3. Press Esc and check the Entity page.
- Expected Result: The Add New Entity pop-up is a modal dialog (role dialog, aria-modal) that closes with Esc and returns the user to the Entity page.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ADDENT-A11Y-01-POPUP-IS-A-MODAL-DIALOG.spec.ts`
- Notes: Screen-reader and keyboard users depend on it.

### TC-SE-ADDENT-ADDR-03-ADDRESS-100-CHARACTER-LIMIT — Address accepts 100 characters and cuts anything longer at 100
- Priority: Medium
- Type: Edge
- Preconditions: Supplier logged in, Add New Entity pop-up open. Nothing is created in UAT (the pop-up only stores a browser draft).
- Test Data: 100 and 101 characters
- Steps:
  1. Type exactly 100 characters in Address.
  2. Type 101 characters.
  3. Read the value kept by the box.
- Expected Result: Address accepts 100 characters and cuts anything longer at 100.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ADDENT-ADDR-03-ADDRESS-100-CHARACTER-LIMIT.spec.ts`
- Notes: 

### TC-SE-ADDENT-ADDR-04-LEADING-SPACES-BLOCKED-IN-ADDRESS — Spaces typed or pasted at the start of Address are not kept
- Priority: Medium
- Type: Edge
- Preconditions: Supplier logged in, Add New Entity pop-up open. Nothing is created in UAT (the pop-up only stores a browser draft).
- Test Data: "   PO-56 STREET"
- Steps:
  1. Type or paste spaces followed by text in Address.
  2. Read the value kept by the box.
- Expected Result: Spaces typed or pasted at the start of Address are not kept.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ADDENT-ADDR-04-LEADING-SPACES-BLOCKED-IN-ADDRESS.spec.ts`
- Notes: 

### TC-SE-ADDENT-ADDR-05-WHITESPACE-ONLY-ADDRESS-REJECTED — An Address made only of spaces is rejected like an empty one
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, Add New Entity pop-up open. Nothing is created in UAT (the pop-up only stores a browser draft).
- Test Data: Address: three spaces
- Steps:
  1. Fill Business Name, City and Business Type.
  2. Type three spaces in Address and leave the box.
  3. Check the message and the Add Entity button.
- Expected Result: An Address made only of spaces is rejected like an empty one.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ADDENT-ADDR-05-WHITESPACE-ONLY-ADDRESS-REJECTED.spec.ts`
- Notes: An Address made only of spaces is the same as an empty one and must be rejected. Known defect KI-SE-009: the script asserts the correct behaviour and fails until fixed.

### TC-SE-ADDENT-CITY-03-CITY-100-CHARACTER-LIMIT — City accepts 100 characters and cuts anything longer at 100
- Priority: Medium
- Type: Edge
- Preconditions: Supplier logged in, Add New Entity pop-up open. Nothing is created in UAT (the pop-up only stores a browser draft).
- Test Data: 100 and 101 characters
- Steps:
  1. Type exactly 100 letters in City.
  2. Type 101 letters.
  3. Read the value kept by the box.
- Expected Result: City accepts 100 characters and cuts anything longer at 100.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ADDENT-CITY-03-CITY-100-CHARACTER-LIMIT.spec.ts`
- Notes: 

### TC-SE-ADDENT-CITY-04-LEADING-SPACES-BLOCKED-IN-CITY — Spaces typed or pasted at the start of City are not kept
- Priority: Medium
- Type: Edge
- Preconditions: Supplier logged in, Add New Entity pop-up open. Nothing is created in UAT (the pop-up only stores a browser draft).
- Test Data: "   DUBAI"
- Steps:
  1. Type or paste spaces followed by text in City.
  2. Read the value kept by the box.
- Expected Result: Spaces typed or pasted at the start of City are not kept.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ADDENT-CITY-04-LEADING-SPACES-BLOCKED-IN-CITY.spec.ts`
- Notes: 

### TC-SE-ADDENT-CITY-05-WHITESPACE-ONLY-CITY-REJECTED — A City made only of spaces is rejected like an empty one
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, Add New Entity pop-up open. Nothing is created in UAT (the pop-up only stores a browser draft).
- Test Data: City: three spaces
- Steps:
  1. Fill Business Name, Address and Business Type.
  2. Type three spaces in City and leave the box.
  3. Check the message and the Add Entity button.
- Expected Result: A City made only of spaces is rejected like an empty one.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ADDENT-CITY-05-WHITESPACE-ONLY-CITY-REJECTED.spec.ts`
- Notes: Known defect KI-SE-009: the script asserts the correct behaviour and fails until fixed.

### TC-SE-ADDENT-CITY-06-CITY-KEPT-AS-TYPED-IN-WIZARD — The City typed in the Add New Entity pop-up arrives unchanged in the wizard (or the pop-up refuses what the wizard cannot keep)
- Priority: High
- Type: Edge
- Preconditions: Supplier logged in, Add New Entity pop-up open. Nothing is created in UAT (the pop-up only stores a browser draft).
- Test Data: City: Port 7 (North)
- Steps:
  1. Fill the pop-up with that City and submit.
  2. Open the wizard (it opens by itself or by address).
  3. Read the City box of Business Info.
- Expected Result: The City typed in the Add New Entity pop-up arrives unchanged in the wizard (or the pop-up refuses what the wizard cannot keep).
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ADDENT-CITY-06-CITY-KEPT-AS-TYPED-IN-WIZARD.spec.ts`
- Notes: The pop-up City box accepts digits and punctuation, but the wizard's City box only keeps letters, so what the user typed arrives changed Known defect KI-SE-014: the script asserts the correct behaviour and fails until fixed.

### TC-SE-ADDENT-CLOSE-02-CLICK-OUTSIDE-KEEPS-POPUP-OPEN — Clicking outside the Add New Entity pop-up leaves it open with the typed values
- Priority: Medium
- Type: Edge
- Preconditions: Supplier logged in, Add New Entity pop-up open. Nothing is created in UAT (the pop-up only stores a browser draft).
- Test Data: Business Name: QA Trading
- Steps:
  1. Type a Business Name.
  2. Click on the dimmed page outside the pop-up.
  3. Check the pop-up and the typed value.
- Expected Result: Clicking outside the Add New Entity pop-up leaves it open with the typed values.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ADDENT-CLOSE-02-CLICK-OUTSIDE-KEEPS-POPUP-OPEN.spec.ts`
- Notes: 

### TC-SE-ADDENT-CLOSE-03-REOPEN-AFTER-CLOSE-IS-CONSISTENT — Reopening the pop-up after closing it shows a usable form whose Add Entity button matches what is filled in
- Priority: Medium
- Type: Edge
- Preconditions: Supplier logged in, Add New Entity pop-up open. Nothing is created in UAT (the pop-up only stores a browser draft).
- Test Data: Business Name: QA Trading
- Steps:
  1. Type a Business Name and close with Esc.
  2. Open Add Entity again.
  3. Compare the form with the state of the Add Entity button.
- Expected Result: Reopening the pop-up after closing it shows a usable form whose Add Entity button matches what is filled in.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ADDENT-CLOSE-03-REOPEN-AFTER-CLOSE-IS-CONSISTENT.spec.ts`
- Notes: 

### TC-SE-ADDENT-ERR-01-MESSAGE-DISAPPEARS-WHEN-FIELD-IS-CORRECTED — The required message of Business Name, Address and City disappears as soon as a value is typed
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, Add New Entity pop-up open. Nothing is created in UAT (the pop-up only stores a browser draft).
- Test Data: See the script
- Steps:
  1. Open Add New Entity.
  2. Click into and leave Business Name, Address and City so the messages show.
  3. Type a value in each and check the message goes away.
- Expected Result: The required message of Business Name, Address and City disappears as soon as a value is typed.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ADDENT-ERR-01-MESSAGE-DISAPPEARS-WHEN-FIELD-IS-CORRECTED.spec.ts`
- Notes: The message must not stay on screen after the user fixes the field.

### TC-SE-ADDENT-INJ-02-SCRIPT-IN-ADDRESS-AND-CITY-INERT — A script or image tag in Address and City runs nothing, is never rendered as markup and causes no error
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, Add New Entity pop-up open. Nothing is created in UAT (the pop-up only stores a browser draft).
- Test Data: <script>alert(1)</script>, <img src=x onerror=alert(1)>
- Steps:
  1. Type the markup in Address and in City.
  2. Submit and open the wizard.
  3. Watch for dialogs, page errors and injected elements.
- Expected Result: A script or image tag in Address and City runs nothing, is never rendered as markup and causes no error.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ADDENT-INJ-02-SCRIPT-IN-ADDRESS-AND-CITY-INERT.spec.ts`
- Notes: 

### TC-SE-ADDENT-INJ-03-SQL-STRING-IN-ALL-FIELDS-INERT — SQL-style text in Business Name, Address and City is kept as plain text (City keeps its letters only) and causes no error
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, Add New Entity pop-up open. Nothing is created in UAT (the pop-up only stores a browser draft).
- Test Data: '; DROP TABLE users;--
- Steps:
  1. Type the SQL-style text in Business Name, Address and City.
  2. Submit and open the wizard.
  3. Read the values and watch for errors.
- Expected Result: SQL-style text in Business Name, Address and City is kept as plain text (City keeps its letters only) and causes no error.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ADDENT-INJ-03-SQL-STRING-IN-ALL-FIELDS-INERT.spec.ts`
- Notes: 

### TC-SE-ADDENT-KEY-01-TAB-ORDER-FOLLOWS-FIELD-ORDER — The Tab key moves through the pop-up in field order, reaches Add Entity when it is enabled, and Esc closes it
- Priority: Medium
- Type: Edge
- Preconditions: Supplier logged in, Add New Entity pop-up open. Nothing is created in UAT (the pop-up only stores a browser draft).
- Test Data: Keyboard only
- Steps:
  1. Open the pop-up and press Tab repeatedly.
  2. Fill the form and Tab to the end.
  3. Press Esc.
- Expected Result: The Tab key moves through the pop-up in field order, reaches Add Entity when it is enabled, and Esc closes it.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ADDENT-KEY-01-TAB-ORDER-FOLLOWS-FIELD-ORDER.spec.ts`
- Notes: 

### TC-SE-ADDENT-KEY-02-ENTER-ON-INCOMPLETE-FORM-DOES-NOT-SUBMIT — Pressing Enter in an incomplete Add New Entity form submits nothing and the pop-up stays open
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, Add New Entity pop-up open. Nothing is created in UAT (the pop-up only stores a browser draft).
- Test Data: See the script
- Steps:
  1. Open Add New Entity and type only a Business Name.
  2. Press Enter.
  3. Check the pop-up and the page.
- Expected Result: Pressing Enter in an incomplete Add New Entity form submits nothing and the pop-up stays open.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ADDENT-KEY-02-ENTER-ON-INCOMPLETE-FORM-DOES-NOT-SUBMIT.spec.ts`
- Notes: LIVE: Enter does not submit even a complete form (only the button does); the script covers the safe case.

### TC-SE-ADDENT-NAME-03-BUSINESS-NAME-100-CHARACTER-LIMIT — Business Name accepts 100 characters and cuts anything longer at 100
- Priority: Medium
- Type: Edge
- Preconditions: Supplier logged in, Add New Entity pop-up open. Nothing is created in UAT (the pop-up only stores a browser draft).
- Test Data: 100 and 101 characters
- Steps:
  1. Type exactly 100 characters in Business Name.
  2. Type 101 characters.
  3. Read the value kept by the box.
- Expected Result: Business Name accepts 100 characters and cuts anything longer at 100.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ADDENT-NAME-03-BUSINESS-NAME-100-CHARACTER-LIMIT.spec.ts`
- Notes: 

### TC-SE-ADDENT-NAME-04-LEADING-SPACES-BLOCKED-IN-BUSINESS-NAME — Spaces typed or pasted at the start of Business Name are not kept
- Priority: Medium
- Type: Edge
- Preconditions: Supplier logged in, Add New Entity pop-up open. Nothing is created in UAT (the pop-up only stores a browser draft).
- Test Data: "   QA Trading"
- Steps:
  1. Type or paste spaces followed by text in Business Name.
  2. Read the value kept by the box.
- Expected Result: Spaces typed or pasted at the start of Business Name are not kept.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ADDENT-NAME-04-LEADING-SPACES-BLOCKED-IN-BUSINESS-NAME.spec.ts`
- Notes: 

### TC-SE-ADDENT-NAME-05-WHITESPACE-ONLY-BUSINESS-NAME-REJECTED — A Business Name made only of spaces is rejected like an empty one
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, Add New Entity pop-up open. Nothing is created in UAT (the pop-up only stores a browser draft).
- Test Data: Business Name: three spaces
- Steps:
  1. Fill Address, City and Business Type.
  2. Type three spaces in Business Name and leave the box.
  3. Check the message and the Add Entity button.
- Expected Result: A Business Name made only of spaces is rejected like an empty one.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ADDENT-NAME-05-WHITESPACE-ONLY-BUSINESS-NAME-REJECTED.spec.ts`
- Notes: Known defect KI-SE-009: the script asserts the correct behaviour and fails until fixed.

### TC-SE-ADDENT-NAME-06-BUSINESS-NAME-MINIMUM-LENGTH — A Business Name of 2 characters cannot be submitted and one of 3 characters can
- Priority: Medium
- Type: Edge
- Preconditions: Supplier logged in, Add New Entity pop-up open. Nothing is created in UAT (the pop-up only stores a browser draft).
- Test Data: AB, ABC, A
- Steps:
  1. Fill Address, City and Business Type.
  2. Type "AB" and check the button.
  3. Type "ABC" and check the button.
  4. Type "A" and check the button.
- Expected Result: A Business Name of 2 characters cannot be submitted and one of 3 characters can.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ADDENT-NAME-06-BUSINESS-NAME-MINIMUM-LENGTH.spec.ts`
- Notes: 

### TC-SE-ADDENT-NAME-07-SHORT-NAME-MESSAGE-EXPLAINS-MINIMUM-LENGTH — A too-short Business Name shows a message about its length, not "is required"
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, Add New Entity pop-up open. Nothing is created in UAT (the pop-up only stores a browser draft).
- Test Data: Business Name: AB
- Steps:
  1. Type "AB" and leave the box.
  2. Read the message.
- Expected Result: A too-short Business Name shows a message about its length, not "is required".
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ADDENT-NAME-07-SHORT-NAME-MESSAGE-EXPLAINS-MINIMUM-LENGTH.spec.ts`
- Notes: Known defect KI-SE-010: the script asserts the correct behaviour and fails until fixed.

### TC-SE-ADDENT-NAME-08-NUMBERS-OR-SYMBOLS-ONLY-NAME-REJECTED — A Business Name made only of digits (12345) or only of symbols (!!!@@@###) cannot be submitted
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, Add New Entity pop-up open. Nothing is created in UAT (the pop-up only stores a browser draft).
- Test Data: See the script
- Steps:
  1. Open Add New Entity and fill Address, City and Business Type.
  2. Type "12345" and then "!!!@@@###" as Business Name.
  3. Check the message and the Add Entity button each time.
- Expected Result: A Business Name made only of digits (12345) or only of symbols (!!!@@@###) cannot be submitted.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ADDENT-NAME-08-NUMBERS-OR-SYMBOLS-ONLY-NAME-REJECTED.spec.ts`
- Notes: LIVE: both are accepted and Add Entity is enabled (see KI-SE-021). Known defect KI-SE-021: the script asserts the correct behaviour and fails until fixed.

### TC-SE-ADDENT-NAME-09-TRAILING-SPACE-TRIMMED-IN-WIZARD — A Business Name typed with a trailing space arrives in the wizard without that space
- Priority: High
- Type: Edge
- Preconditions: Supplier logged in, Add New Entity pop-up open. Nothing is created in UAT (the pop-up only stores a browser draft).
- Test Data: See the script
- Steps:
  1. Fill the pop-up with Business Name "Acme Trading " (trailing space) and submit.
  2. Open the wizard.
  3. Read Business Name on Business Info.
- Expected Result: A Business Name typed with a trailing space arrives in the wizard without that space.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ADDENT-NAME-09-TRAILING-SPACE-TRIMMED-IN-WIZARD.spec.ts`
- Notes: Nothing is created in UAT (the pop-up only stores a browser draft). Known defect KI-SE-024: the script asserts the correct behaviour and fails until fixed.

### TC-SE-ADDENT-OPEN-02-DIRECT-LINK-OPENS-POPUP — Opening the /entity#addEntity address directly shows the Add New Entity pop-up over the Entity page
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, Add New Entity pop-up open. Nothing is created in UAT (the pop-up only stores a browser draft).
- Test Data: /entity#addEntity
- Steps:
  1. Open the address /entity#addEntity directly.
  2. Check the pop-up and the Add Entity button.
- Expected Result: Opening the /entity#addEntity address directly shows the Add New Entity pop-up over the Entity page.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ADDENT-OPEN-02-DIRECT-LINK-OPENS-POPUP.spec.ts`
- Notes: 

### TC-SE-ADDENT-RESP-01-POPUP-FITS-MOBILE-SCREEN — On a phone-sized screen the Add New Entity pop-up fits the screen and can be filled and submitted
- Priority: Medium
- Type: Edge
- Preconditions: Supplier logged in, Add New Entity pop-up open. Nothing is created in UAT (the pop-up only stores a browser draft).
- Test Data: Screen 390 x 844
- Steps:
  1. Open the Entity page on a phone-sized screen and open Add Entity.
  2. Fill every field.
  3. Check that every field and the button are reachable.
- Expected Result: On a phone-sized screen the Add New Entity pop-up fits the screen and can be filled and submitted.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ADDENT-RESP-01-POPUP-FITS-MOBILE-SCREEN.spec.ts`
- Notes: 

### TC-SE-ADDENT-SPEC-01-SPECIAL-CHARACTERS-AND-UNICODE-ACCEPTED — Business Name, Address and City accept punctuation, accented letters and Arabic text
- Priority: Medium
- Type: Edge
- Preconditions: Supplier logged in, Add New Entity pop-up open. Nothing is created in UAT (the pop-up only stores a browser draft).
- Test Data: Name: Al-Amin & Sons (L.L.C.) Niño; Arabic text
- Steps:
  1. Type the punctuation, accented and Arabic text in the three boxes.
  2. Read the values and any messages.
- Expected Result: Business Name, Address and City accept punctuation, accented letters and Arabic text.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ADDENT-SPEC-01-SPECIAL-CHARACTERS-AND-UNICODE-ACCEPTED.spec.ts`
- Notes: 

### TC-SE-ADDENT-SUBMIT-01-ENABLED-ONLY-WHEN-EVERY-REQUIRED-FIELD-IS-SET — Add Entity is disabled whenever any one required field is empty and enabled when all are set
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, Add New Entity pop-up open. Nothing is created in UAT (the pop-up only stores a browser draft).
- Test Data: Each field emptied in turn
- Steps:
  1. Fill all four required fields: the button is enabled.
  2. Empty one field at a time (Business Name, Address, City) and choose no type.
  3. Check the button each time.
- Expected Result: Add Entity is disabled whenever any one required field is empty and enabled when all are set.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ADDENT-SUBMIT-01-ENABLED-ONLY-WHEN-EVERY-REQUIRED-FIELD-IS-SET.spec.ts`
- Notes: 

### TC-SE-ADDENT-SUBMIT-02-DOUBLE-CLICK-SUBMITS-ONCE — A double-click on Add Entity opens the onboarding wizard once, like a single click, and Back returns to the Entity page
- Priority: High
- Type: Edge
- Preconditions: Supplier logged in, Add New Entity pop-up open. Nothing is created in UAT (the pop-up only stores a browser draft).
- Test Data: Complete form
- Steps:
  1. Fill the pop-up.
  2. Double-click Add Entity.
  3. Check the wizard opens once and Back returns to the Entity page.
- Expected Result: A double-click on Add Entity opens the onboarding wizard once, like a single click, and Back returns to the Entity page.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ADDENT-SUBMIT-02-DOUBLE-CLICK-SUBMITS-ONCE.spec.ts`
- Notes: A double-click on Add Entity must behave like a single click: the onboarding wizard opens once and Back returns to the Entity page. Known defect KI-SE-015: the script asserts the correct behaviour and fails until fixed.

### TC-SE-ADDENT-TYPE-01-BUSINESS-TYPE-REQUIRED — Add Entity stays disabled until a Business Type (Buyer or Supplier) is chosen
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, Add New Entity pop-up open. Nothing is created in UAT (the pop-up only stores a browser draft).
- Test Data: No type chosen
- Steps:
  1. Fill Business Name, Address and City.
  2. Leave Business Type unchosen.
  3. Check the button, then choose a type.
- Expected Result: Add Entity stays disabled until a Business Type (Buyer or Supplier) is chosen.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ADDENT-TYPE-01-BUSINESS-TYPE-REQUIRED.spec.ts`
- Notes: 

### TC-SE-ADDENT-TYPE-02-ONLY-ONE-TYPE-SELECTED — Choosing Buyer or Supplier selects exactly one of them at a time
- Priority: Medium
- Type: Edge
- Preconditions: Supplier logged in, Add New Entity pop-up open. Nothing is created in UAT (the pop-up only stores a browser draft).
- Test Data: Buyer, Supplier
- Steps:
  1. Click Buyer, then Supplier, then Supplier again.
  2. Check which pill is active each time.
- Expected Result: Choosing Buyer or Supplier selects exactly one of them at a time.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ADDENT-TYPE-02-ONLY-ONE-TYPE-SELECTED.spec.ts`
- Notes: 

### TC-SE-ADDENT-TYPE-03-BUYER-SUBMIT-STARTS-ONBOARDING — Submitting the Add New Entity pop-up as a Buyer opens the onboarding wizard or adds the entity to the list
- Priority: High
- Type: Edge
- Preconditions: Supplier logged in, Add New Entity pop-up open. Nothing is created in UAT (the pop-up only stores a browser draft).
- Test Data: Business Type: Buyer
- Steps:
  1. Fill the pop-up with Business Type Buyer.
  2. Click Add Entity.
  3. Check that the wizard opens or a card appears.
- Expected Result: Submitting the Add New Entity pop-up as a Buyer opens the onboarding wizard or adds the entity to the list.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ADDENT-TYPE-03-BUYER-SUBMIT-STARTS-ONBOARDING.spec.ts`
- Notes: Known defect KI-SE-008: the script asserts the correct behaviour and fails until fixed.

### TC-SE-ADDENT-UI-01-POPUP-LABELS-MARKERS-LIMITS-AND-INITIAL-STATE — The Add New Entity pop-up opens with * on all five labels, a 100-character limit on the three text boxes, AED selected, no Business Type chosen and Add Entity disabled
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, Add New Entity pop-up open. Nothing is created in UAT (the pop-up only stores a browser draft).
- Test Data: See the script
- Steps:
  1. Open the step.
  2. Read every field label / placeholder and each length limit.
  3. Compare with the expected list (see the script).
- Expected Result: The Add New Entity pop-up opens with * on all five labels, a 100-character limit on the three text boxes, AED selected, no Business Type chosen and Add Entity disabled.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-ADDENT-UI-01-POPUP-LABELS-MARKERS-LIMITS-AND-INITIAL-STATE.spec.ts`
- Notes: UI ground truth captured 2026-10-14.

### Section: Onboarding wizard, new Add Entity page (added by the live-UI reviews 2026-10-14)

### TC-SE-WIZ-ADMIN-EIDCOPY-U07-EMIRATES-ID-COPY-REPLACE-FILE-UPDATES-NAME — Choosing a second file for Emirates ID Copy replaces the first and shows the new file name
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Open Account Admin Details.
  2. Choose a first file.
  3. Choose a second file with another name.
  4. Read the file name shown.
- Expected Result: Choosing a second file for Emirates ID Copy replaces the first and shows the new file name.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-ADMIN-EIDCOPY-U07-EMIRATES-ID-COPY-REPLACE-FILE-UPDATES-NAME.spec.ts`
- Notes: The file box can be used again without clearing it first (scan answered locally).

### TC-SE-WIZ-ADMIN-EIDCOPY-U08-EMIRATES-ID-COPY-CLEAR-FILE-REMOVES-IT-AND-REQUIRES-AGAIN — Clearing the file of Emirates ID Copy with the x icon removes it and the field is mandatory again
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Open Account Admin Details and fill it completely, file included.
  2. Click the x icon next to the file name.
  3. Check the file is gone.
  4. Click Save and Proceed (or the Add button) and read the messages.
- Expected Result: Clearing the file of Emirates ID Copy with the x icon removes it and the field is mandatory again.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-ADMIN-EIDCOPY-U08-EMIRATES-ID-COPY-CLEAR-FILE-REMOVES-IT-AND-REQUIRES-AGAIN.spec.ts`
- Notes: The x icon next to the file name must really remove the file (scan answered locally).

### TC-SE-WIZ-ADMIN-EIDNUM-05-EMIRATES-ID-MUST-BE-EXACTLY-15-DIGITS — An Emirates ID Number of 14 or 16 digits is rejected with "must be exactly 15 digits" and one of 15 digits is accepted
- Priority: Medium
- Type: Edge
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Open Account Admin Details.
  2. Enter a 14-digit Emirates ID and click Save and Proceed; close the message box.
  3. Repeat with 16 digits.
  4. Enter 15 digits and click Save and Proceed.
- Expected Result: An Emirates ID Number of 14 or 16 digits is rejected with "must be exactly 15 digits" and one of 15 digits is accepted.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-ADMIN-EIDNUM-05-EMIRATES-ID-MUST-BE-EXACTLY-15-DIGITS.spec.ts`
- Notes: Boundary of the Emirates ID length.

### TC-SE-WIZ-ADMIN-MAIL-01-VALID-ADMIN-EMAIL-ACCEPTED — A valid Admin Email ID is accepted with no validation error
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: admin@qaautomation.com
- Steps:
  1. Open Account Admin Details and fill all fields with a valid Admin Email ID.
  2. Click Save and Proceed.
- Expected Result: A valid Admin Email ID is accepted with no validation error.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-ADMIN-MAIL-01-VALID-ADMIN-EMAIL-ACCEPTED.spec.ts`
- Notes: 

### TC-SE-WIZ-ADMIN-MAIL-02-EMPTY-ADMIN-EMAIL-REJECTED — An empty Admin Email ID shows a "required" message and the step cannot be completed
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: Admin Email ID: (empty)
- Steps:
  1. Fill every field except Admin Email ID.
  2. Click Save and Proceed.
- Expected Result: An empty Admin Email ID shows a "required" message and the step cannot be completed.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-ADMIN-MAIL-02-EMPTY-ADMIN-EMAIL-REJECTED.spec.ts`
- Notes: 

### TC-SE-WIZ-ADMIN-MAIL-03-INVALID-ADMIN-EMAIL-REJECTED — A malformed Admin Email ID shows "Invalid Email format." and the step cannot be completed
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: abc, a@b, a@b.c, user@@x.com, "user name@x.com"
- Steps:
  1. Fill the step with each malformed address in turn.
  2. Click Save and Proceed.
- Expected Result: A malformed Admin Email ID shows "Invalid Email format." and the step cannot be completed.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-ADMIN-MAIL-03-INVALID-ADMIN-EMAIL-REJECTED.spec.ts`
- Notes: LIVE message: "Invalid Email format." for abc, a@b, a@b.c, user@@x.com and "user name@x.com".

### TC-SE-WIZ-ADMIN-MAIL-04-OVERLONG-ADMIN-EMAIL-REJECTED — An Admin Email ID longer than 254 characters is cut or rejected with a message
- Priority: High
- Type: Edge
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: 257-character address
- Steps:
  1. Type an address of 257 characters.
  2. Leave the box.
  3. Read the value and the message.
- Expected Result: An Admin Email ID longer than 254 characters is cut or rejected with a message.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-ADMIN-MAIL-04-OVERLONG-ADMIN-EMAIL-REJECTED.spec.ts`
- Notes: Known defect KI-SE-011: the script asserts the correct behaviour and fails until fixed.

### TC-SE-WIZ-ADMIN-MAIL-05-PLUS-ADDRESS-ACCEPTED — An Admin Email ID with a plus tag (name+uat@company.com) is accepted and the step completes
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Fill Account Admin Details with Admin Email ID "admin+uat@qaautomation.com".
  2. Click Save and Proceed.
- Expected Result: An Admin Email ID with a plus tag (name+uat@company.com) is accepted and the step completes.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-ADMIN-MAIL-05-PLUS-ADDRESS-ACCEPTED.spec.ts`
- Notes: A valid but unusual address is not refused.

### TC-SE-WIZ-ADMIN-MCC-01-ADMIN-COUNTRY-CODE-OPTIONS-AND-DEFAULT — The admin mobile country code defaults to +971 and offers the supported codes
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: Country code list
- Steps:
  1. Open Account Admin Details.
  2. Read the country-code list and its default.
- Expected Result: The admin mobile country code defaults to +971 and offers the supported codes.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-ADMIN-MCC-01-ADMIN-COUNTRY-CODE-OPTIONS-AND-DEFAULT.spec.ts`
- Notes: 

### TC-SE-WIZ-ADMIN-MOBILE-04-EIGHT-DIGITS-REJECTED-NINE-ACCEPTED — An Admin Mobile Number of 8 digits is rejected and one of 9 digits is accepted
- Priority: Medium
- Type: Edge
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Open Account Admin Details.
  2. Fill it with an 8-digit Mobile Number and click Save and Proceed; close the message box.
  3. Replace it with 9 digits and click Save and Proceed.
- Expected Result: An Admin Mobile Number of 8 digits is rejected and one of 9 digits is accepted.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-ADMIN-MOBILE-04-EIGHT-DIGITS-REJECTED-NINE-ACCEPTED.spec.ts`
- Notes: Boundary of the UAE number length (+971 selected).

### TC-SE-WIZ-ADMIN-NAME-04-WHITESPACE-ONLY-ADMIN-NAME-REJECTED — Admin Name made of spaces only is treated as empty: a "required" message shows and the step cannot be completed
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: Three spaces
- Steps:
  1. Open Account Admin Details (the earlier steps are filled with valid data).
  2. Fill every other field with valid data.
  3. Type spaces only in Admin Name.
  4. Click Save and Proceed.
  5. Read the messages and check the step did not complete.
- Expected Result: Admin Name made of spaces only is treated as empty: a "required" message shows and the step cannot be completed.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-ADMIN-NAME-04-WHITESPACE-ONLY-ADMIN-NAME-REJECTED.spec.ts`
- Notes: Spaces are not a value: the box drops them, so the field is empty and mandatory.

### TC-SE-WIZ-ADMIN-NAME-05-NAME-WITH-ACCENT-APOSTROPHE-HYPHEN-KEPT — Admin Name keeps legitimate characters (José Müller, O'Brien-Smith) as typed, or the box says why it cannot
- Priority: High
- Type: Edge
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Open Account Admin Details.
  2. Type each of the names listed in the title, one after the other.
  3. Leave the box after each one.
  4. Compare what the box shows with what was typed.
- Expected Result: Admin Name keeps legitimate characters (José Müller, O'Brien-Smith) as typed, or the box says why it cannot.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-ADMIN-NAME-05-NAME-WITH-ACCENT-APOSTROPHE-HYPHEN-KEPT.spec.ts`
- Notes: A real name is not altered silently. LIVE: same letters are dropped silently (see KI-SE-016). Known defect KI-SE-016: the script asserts the correct behaviour and fails until fixed.

### TC-SE-WIZ-AOA-U07-ARTICLES-OF-ASSOCIATION-PROOF-REPLACE-FILE-UPDATES-NAME — Choosing a second file for Articles of Association Proof replaces the first and shows the new file name
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Open Articles of Association.
  2. Choose a first file.
  3. Choose a second file with another name.
  4. Read the file name shown.
- Expected Result: Choosing a second file for Articles of Association Proof replaces the first and shows the new file name.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-AOA-U07-ARTICLES-OF-ASSOCIATION-PROOF-REPLACE-FILE-UPDATES-NAME.spec.ts`
- Notes: The file box can be used again without clearing it first (scan answered locally).

### TC-SE-WIZ-AOA-U08-ARTICLES-OF-ASSOCIATION-PROOF-CLEAR-FILE-REMOVES-IT-AND-REQUIRES-AGAIN — Clearing the file of Articles of Association Proof with the x icon removes it and the field is mandatory again
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Open Articles of Association and fill it completely, file included.
  2. Click the x icon next to the file name.
  3. Check the file is gone.
  4. Click Save and Proceed (or the Add button) and read the messages.
- Expected Result: Clearing the file of Articles of Association Proof with the x icon removes it and the field is mandatory again.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-AOA-U08-ARTICLES-OF-ASSOCIATION-PROOF-CLEAR-FILE-REMOVES-IT-AND-REQUIRES-AGAIN.spec.ts`
- Notes: The x icon next to the file name must really remove the file (scan answered locally).

### TC-SE-WIZ-AS-DESIG-05-WHITESPACE-ONLY-DESIGNATION-REJECTED — Designation made of spaces only is treated as empty: a "required" message shows and the step cannot be completed
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: Three spaces
- Steps:
  1. Open Authorized Signatory Details (the earlier steps are filled with valid data).
  2. Fill every other field with valid data.
  3. Type spaces only in Designation.
  4. Click Save and Proceed.
  5. Read the messages and check the step did not complete.
- Expected Result: Designation made of spaces only is treated as empty: a "required" message shows and the step cannot be completed.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-AS-DESIG-05-WHITESPACE-ONLY-DESIGNATION-REJECTED.spec.ts`
- Notes: Spaces are not a value: the box drops them, so the field is empty and mandatory.

### TC-SE-WIZ-AS-DOB-05-IMPLAUSIBLE-OLD-DATE-OF-BIRTH-REJECTED — A Date of Birth in 1880 (a person aged 146) is rejected with a message and the step cannot be completed
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Fill Authorized Signatory Details with Date of Birth 1880-01-01.
  2. Click Save and Proceed.
- Expected Result: A Date of Birth in 1880 (a person aged 146) is rejected with a message and the step cannot be completed.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-AS-DOB-05-IMPLAUSIBLE-OLD-DATE-OF-BIRTH-REJECTED.spec.ts`
- Notes: LIVE: the date box has no earliest date and accepts 1880-01-01 (see KI-SE-019). Known defect KI-SE-019: the script asserts the correct behaviour and fails until fixed.

### TC-SE-WIZ-AS-EMAIL-04-EMAIL-WITHOUT-DOMAIN-EXTENSION-REJECTED — An Authorized Signatory Email ID without a domain extension (user@x) is rejected with a message and the step cannot be completed
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Fill Authorized Signatory Details with Email ID "user@x".
  2. Click Save and Proceed.
- Expected Result: An Authorized Signatory Email ID without a domain extension (user@x) is rejected with a message and the step cannot be completed.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-AS-EMAIL-04-EMAIL-WITHOUT-DOMAIN-EXTENSION-REJECTED.spec.ts`
- Notes: LIVE: the Admin Email ID rejects "user@x" ("Invalid Email format.") but this box accepts it and the step completes (see KI-SE-018). Known defect KI-SE-018: the script asserts the correct behaviour and fails until fixed.

### TC-SE-WIZ-AS-EMAIL-05-OVERLONG-EMAIL-REJECTED — An Authorized Signatory Email ID longer than 254 characters is cut or rejected with a message
- Priority: Medium
- Type: Edge
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Type an e-mail address of 254+ characters in Email ID.
  2. Leave the box.
  3. Read the value and the message.
- Expected Result: An Authorized Signatory Email ID longer than 254 characters is cut or rejected with a message.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-AS-EMAIL-05-OVERLONG-EMAIL-REJECTED.spec.ts`
- Notes: Same rule as the Admin Email ID (see KI-SE-011): the box has no length limit.

### TC-SE-WIZ-AS-EMAIL-06-PLUS-ADDRESS-ACCEPTED — An Authorized Signatory Email ID with a plus tag (name+uat@company.com) is accepted and the step completes
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Fill the step with Email ID "rehan+uat@rehanairlines.com".
  2. Click Save and Proceed.
- Expected Result: An Authorized Signatory Email ID with a plus tag (name+uat@company.com) is accepted and the step completes.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-AS-EMAIL-06-PLUS-ADDRESS-ACCEPTED.spec.ts`
- Notes: A valid but unusual address is not refused.

### TC-SE-WIZ-AS-IDTYPE-04-CHANGING-ID-TYPE-REVALIDATES-ID-NUMBER — A passport number typed first and then switched to ID Type Emirates ID cannot complete the step
- Priority: Medium
- Type: Edge
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Choose ID Type Passport and type ID Number A1234567.
  2. Switch ID Type to Emirates ID.
  3. Click Save and Proceed.
- Expected Result: A passport number typed first and then switched to ID Type Emirates ID cannot complete the step.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-AS-IDTYPE-04-CHANGING-ID-TYPE-REVALIDATES-ID-NUMBER.spec.ts`
- Notes: A number typed for one ID type must not slip through as another.

### TC-SE-WIZ-AS-NAME-05-WHITESPACE-ONLY-AUTHORIZED-SIGNATORY-NAME-REJECTED — Authorized Signatory Name made of spaces only is treated as empty: a "required" message shows and the step cannot be completed
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: Three spaces
- Steps:
  1. Open Authorized Signatory Details (the earlier steps are filled with valid data).
  2. Fill every other field with valid data.
  3. Type spaces only in Authorized Signatory Name.
  4. Click Save and Proceed.
  5. Read the messages and check the step did not complete.
- Expected Result: Authorized Signatory Name made of spaces only is treated as empty: a "required" message shows and the step cannot be completed.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-AS-NAME-05-WHITESPACE-ONLY-AUTHORIZED-SIGNATORY-NAME-REJECTED.spec.ts`
- Notes: Spaces are not a value: the box drops them, so the field is empty and mandatory.

### TC-SE-WIZ-AS-NAME-06-NAME-WITH-ACCENT-APOSTROPHE-HYPHEN-KEPT — Authorized Signatory Name keeps legitimate characters (José Müller, O'Brien-Smith) as typed, or the box says why it cannot
- Priority: High
- Type: Edge
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Open Authorized Signatory Details.
  2. Type each of the names listed in the title, one after the other.
  3. Leave the box after each one.
  4. Compare what the box shows with what was typed.
- Expected Result: Authorized Signatory Name keeps legitimate characters (José Müller, O'Brien-Smith) as typed, or the box says why it cannot.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-AS-NAME-06-NAME-WITH-ACCENT-APOSTROPHE-HYPHEN-KEPT.spec.ts`
- Notes: A real name is not altered silently. LIVE: same letters are dropped silently (see KI-SE-016). Known defect KI-SE-016: the script asserts the correct behaviour and fails until fixed.

### TC-SE-WIZ-BANK-ACCNAME-05-WHITESPACE-ONLY-ACCOUNT-NAME-REJECTED — Account Name made of spaces only is treated as empty: a "required" message shows and the step cannot be completed
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: Three spaces
- Steps:
  1. Open Bank Account Details (the earlier steps are filled with valid data).
  2. Fill every other field with valid data.
  3. Type spaces only in Account Name.
  4. Click ADD STAKEHOLDER / Add Account.
  5. Read the messages and check the step did not complete.
- Expected Result: Account Name made of spaces only is treated as empty: a "required" message shows and the step cannot be completed.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BANK-ACCNAME-05-WHITESPACE-ONLY-ACCOUNT-NAME-REJECTED.spec.ts`
- Notes: Spaces are not a value: the box drops them, so the field is empty and mandatory.

### TC-SE-WIZ-BANK-ACCNAME-06-ACCOUNT-NAME-WITH-AMPERSAND-HYPHEN-DOT-KEPT — Account Name keeps legitimate characters (Smith & Sons Trading Co., A-B Logistics 2) as typed, or the box says why it cannot
- Priority: High
- Type: Edge
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Open Bank Account Details.
  2. Type each of the names listed in the title, one after the other.
  3. Leave the box after each one.
  4. Compare what the box shows with what was typed.
- Expected Result: Account Name keeps legitimate characters (Smith & Sons Trading Co., A-B Logistics 2) as typed, or the box says why it cannot.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BANK-ACCNAME-06-ACCOUNT-NAME-WITH-AMPERSAND-HYPHEN-DOT-KEPT.spec.ts`
- Notes: A real name is not altered silently. LIVE: the box keeps letters and spaces only, so "&", "-", "." and digits vanish silently (see KI-SE-016). Known defect KI-SE-016: the script asserts the correct behaviour and fails until fixed.

### TC-SE-WIZ-BANK-BRANCH-05-WHITESPACE-ONLY-BANK-BRANCH-REJECTED — Bank Branch made of spaces only is treated as empty: a "required" message shows and the step cannot be completed
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: Three spaces
- Steps:
  1. Open Bank Account Details (the earlier steps are filled with valid data).
  2. Fill every other field with valid data.
  3. Type spaces only in Bank Branch.
  4. Click ADD STAKEHOLDER / Add Account.
  5. Read the messages and check the step did not complete.
- Expected Result: Bank Branch made of spaces only is treated as empty: a "required" message shows and the step cannot be completed.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BANK-BRANCH-05-WHITESPACE-ONLY-BANK-BRANCH-REJECTED.spec.ts`
- Notes: Spaces are not a value: the box drops them, so the field is empty and mandatory.

### TC-SE-WIZ-BANK-DEL-01-DELETE-ACCOUNT-REMOVES-ROW — Deleting a listed bank account removes its row and keeps the others
- Priority: High
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: Two accounts
- Steps:
  1. Add two bank accounts.
  2. Click the trash icon on the second row.
  3. Check the rows.
- Expected Result: Deleting a listed bank account removes its row and keeps the others.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BANK-DEL-01-DELETE-ACCOUNT-REMOVES-ROW.spec.ts`
- Notes: Known defect KI-SE-012: the script asserts the correct behaviour and fails until fixed.

### TC-SE-WIZ-BANK-EDIT-01-EDIT-ACCOUNT-UPDATES-ROW — Editing a listed bank account loads it into the form and Update Account changes the row without adding another
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: One account
- Steps:
  1. Add a bank account.
  2. Click the pencil on its row, change the Account Name and click Update Account.
  3. Check the rows.
- Expected Result: Editing a listed bank account loads it into the form and Update Account changes the row without adding another.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BANK-EDIT-01-EDIT-ACCOUNT-UPDATES-ROW.spec.ts`
- Notes: 

### TC-SE-WIZ-BANK-EMIRATE-04-WHITESPACE-ONLY-BANK-EMIRATE-REJECTED — Bank Emirate made of spaces only is treated as empty: a "required" message shows and the step cannot be completed
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: Three spaces
- Steps:
  1. Open Bank Account Details (the earlier steps are filled with valid data).
  2. Fill every other field with valid data.
  3. Type spaces only in Bank Emirate.
  4. Click ADD STAKEHOLDER / Add Account.
  5. Read the messages and check the step did not complete.
- Expected Result: Bank Emirate made of spaces only is treated as empty: a "required" message shows and the step cannot be completed.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BANK-EMIRATE-04-WHITESPACE-ONLY-BANK-EMIRATE-REJECTED.spec.ts`
- Notes: Spaces are not a value: the box drops them, so the field is empty and mandatory.

### TC-SE-WIZ-BANK-IBAN-05-IBAN-LETTERS-UPPERCASED-AND-SPACES-REMOVED — An IBAN typed in lower case with spaces is stored in capitals without the spaces
- Priority: High
- Type: Edge
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Open Bank Account Details.
  2. Type "ae27 8347 8738 2784 2378 347" in IBAN.
  3. Read the value.
- Expected Result: An IBAN typed in lower case with spaces is stored in capitals without the spaces.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BANK-IBAN-05-IBAN-LETTERS-UPPERCASED-AND-SPACES-REMOVED.spec.ts`
- Notes: Pasting "ae27 8347 ..." from a bank letter must give a clean IBAN. Known defect KI-SE-023: the script asserts the correct behaviour and fails until fixed.

### TC-SE-WIZ-BANK-LETTER-U07-BANK-LETTER-REPLACE-FILE-UPDATES-NAME — Choosing a second file for Bank Letter replaces the first and shows the new file name
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Open Bank Account Details.
  2. Choose a first file.
  3. Choose a second file with another name.
  4. Read the file name shown.
- Expected Result: Choosing a second file for Bank Letter replaces the first and shows the new file name.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BANK-LETTER-U07-BANK-LETTER-REPLACE-FILE-UPDATES-NAME.spec.ts`
- Notes: The file box can be used again without clearing it first (scan answered locally).

### TC-SE-WIZ-BANK-LETTER-U08-BANK-LETTER-CLEAR-FILE-REMOVES-IT-AND-REQUIRES-AGAIN — Clearing the file of Bank Letter with the x icon removes it and the field is mandatory again
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Open Bank Account Details and fill it completely, file included.
  2. Click the x icon next to the file name.
  3. Check the file is gone.
  4. Click Save and Proceed (or the Add button) and read the messages.
- Expected Result: Clearing the file of Bank Letter with the x icon removes it and the field is mandatory again.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BANK-LETTER-U08-BANK-LETTER-CLEAR-FILE-REMOVES-IT-AND-REQUIRES-AGAIN.spec.ts`
- Notes: The x icon next to the file name must really remove the file (scan answered locally).

### TC-SE-WIZ-BANK-PRIMARY-01-ONE-PRIMARY-ACCOUNT-CAN-BE-CHOSEN — The first bank account is primary by default and choosing another moves the primary mark
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: Two accounts
- Steps:
  1. Add two accounts.
  2. Check which row is primary.
  3. Choose the other row as primary.
- Expected Result: The first bank account is primary by default and choosing another moves the primary mark.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BANK-PRIMARY-01-ONE-PRIMARY-ACCOUNT-CAN-BE-CHOSEN.spec.ts`
- Notes: 

### TC-SE-WIZ-BANK-RESET-01-FORM-CLEARS-AFTER-ADDING-ACCOUNT — After a bank account is added the form fields are empty again
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: One account
- Steps:
  1. Fill the form and click Add Account.
  2. Read the form fields.
- Expected Result: After a bank account is added the form fields are empty again.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BANK-RESET-01-FORM-CLEARS-AFTER-ADDING-ACCOUNT.spec.ts`
- Notes: 

### TC-SE-WIZ-BANK-SEARCH-01-TYPING-FILTERS-BANK-LIST — Typing in the Bank Name list narrows it to the matching banks
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: Text: ABU
- Steps:
  1. Open the Bank Name list.
  2. Type part of a bank name.
  3. Read the filtered list.
- Expected Result: Typing in the Bank Name list narrows it to the matching banks.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BANK-SEARCH-01-TYPING-FILTERS-BANK-LIST.spec.ts`
- Notes: 

### TC-SE-WIZ-BANK-SEARCH-02-NO-MATCH-SHOWS-NO-ITEMS — Searching for a bank that does not exist shows "No items found" and nothing is selected
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: Text: ZZZZZ
- Steps:
  1. Open the Bank Name list.
  2. Type a name that does not exist.
- Expected Result: Searching for a bank that does not exist shows "No items found" and nothing is selected.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BANK-SEARCH-02-NO-MATCH-SHOWS-NO-ITEMS.spec.ts`
- Notes: 

### TC-SE-WIZ-BANK-SWIFT-01-BIC-FILLS-FROM-SELECTED-BANK — Choosing a bank fills the Swift/BIC Code and a different bank changes it
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: ABU DHABI COMMERCIAL BANK
- Steps:
  1. Choose a bank.
  2. Read the Swift/BIC Code.
  3. Choose a different bank.
- Expected Result: Choosing a bank fills the Swift/BIC Code and a different bank changes it.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BANK-SWIFT-01-BIC-FILLS-FROM-SELECTED-BANK.spec.ts`
- Notes: 

### TC-SE-WIZ-BIZ-ADDR1-05-WHITESPACE-ONLY-ADDRESS-LINE-1-REJECTED — Address Line 1 made of spaces only is treated as empty: a "required" message shows and the step cannot be completed
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: Three spaces
- Steps:
  1. Open Business Info (the earlier steps are filled with valid data).
  2. Fill every other field with valid data.
  3. Type spaces only in Address Line 1.
  4. Click Save and Proceed.
  5. Read the messages and check the step did not complete.
- Expected Result: Address Line 1 made of spaces only is treated as empty: a "required" message shows and the step cannot be completed.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-ADDR1-05-WHITESPACE-ONLY-ADDRESS-LINE-1-REJECTED.spec.ts`
- Notes: Spaces are not a value: the box drops them, so the field is empty and mandatory. Known defect KI-SE-022: the script asserts the correct behaviour and fails until fixed.

### TC-SE-WIZ-BIZ-ANNUAL-06-DECIMAL-ANNUAL-PROJECTED-VOLUME-NOT-SILENTLY-CHANGED — A decimal point typed in Annual Projected Volume is not silently dropped (1000.50 must not become 100050)
- Priority: High
- Type: Edge
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Open Business Info.
  2. Type the decimal value named in the title.
  3. Leave the box.
  4. Read the value the box keeps and any message.
- Expected Result: A decimal point typed in Annual Projected Volume is not silently dropped (1000.50 must not become 100050).
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-ANNUAL-06-DECIMAL-ANNUAL-PROJECTED-VOLUME-NOT-SILENTLY-CHANGED.spec.ts`
- Notes: LIVE: the "." is removed and the digits join, so the value silently becomes ten times (or more) larger (see KI-SE-017). Known defect KI-SE-017: the script asserts the correct behaviour and fails until fixed.

### TC-SE-WIZ-BIZ-ANNUAL-07-ANNUAL-PROJECTED-VOLUME-20-DIGIT-LIMIT — Annual Projected Volume accepts 20 digits and cuts anything longer at 20
- Priority: Medium
- Type: Edge
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Open Business Info.
  2. Type 20 digits.
  3. Type 21 digits.
  4. Read the value kept and the box limit.
- Expected Result: Annual Projected Volume accepts 20 digits and cuts anything longer at 20.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-ANNUAL-07-ANNUAL-PROJECTED-VOLUME-20-DIGIT-LIMIT.spec.ts`
- Notes: The box takes at most 20 characters (maxlength 20).

### TC-SE-WIZ-BIZ-AVGVAL-06-DECIMAL-AVERAGE-TRANSACTION-VALUE-NOT-SILENTLY-CHANGED — A decimal point typed in Average Transaction Value is not silently dropped (1000.50 must not become 100050)
- Priority: High
- Type: Edge
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Open Business Info.
  2. Type the decimal value named in the title.
  3. Leave the box.
  4. Read the value the box keeps and any message.
- Expected Result: A decimal point typed in Average Transaction Value is not silently dropped (1000.50 must not become 100050).
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-AVGVAL-06-DECIMAL-AVERAGE-TRANSACTION-VALUE-NOT-SILENTLY-CHANGED.spec.ts`
- Notes: LIVE: the "." is removed and the digits join, so the value silently becomes ten times (or more) larger (see KI-SE-017). Known defect KI-SE-017: the script asserts the correct behaviour and fails until fixed.

### TC-SE-WIZ-BIZ-AVGVAL-07-AVERAGE-TRANSACTION-VALUE-20-DIGIT-LIMIT — Average Transaction Value accepts 20 digits and cuts anything longer at 20
- Priority: Medium
- Type: Edge
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Open Business Info.
  2. Type 20 digits.
  3. Type 21 digits.
  4. Read the value kept and the box limit.
- Expected Result: Average Transaction Value accepts 20 digits and cuts anything longer at 20.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-AVGVAL-07-AVERAGE-TRANSACTION-VALUE-20-DIGIT-LIMIT.spec.ts`
- Notes: The box takes at most 20 characters (maxlength 20).

### TC-SE-WIZ-BIZ-CITY-05-WHITESPACE-ONLY-CITY-REJECTED — City made of spaces only is treated as empty: a "required" message shows and the step cannot be completed
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: Three spaces
- Steps:
  1. Open Business Info (the earlier steps are filled with valid data).
  2. Fill every other field with valid data.
  3. Type spaces only in City.
  4. Click Save and Proceed.
  5. Read the messages and check the step did not complete.
- Expected Result: City made of spaces only is treated as empty: a "required" message shows and the step cannot be completed.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-CITY-05-WHITESPACE-ONLY-CITY-REJECTED.spec.ts`
- Notes: Spaces are not a value: the box drops them, so the field is empty and mandatory.

### TC-SE-WIZ-BIZ-EMPLOYEES-01-VALID-EMPLOYEES-ACCEPTED — A valid Number of Employees is accepted with no validation error
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: Number of Employees: 10
- Steps:
  1. Type a valid value.
  2. Leave the box.
- Expected Result: A valid Number of Employees is accepted with no validation error.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-EMPLOYEES-01-VALID-EMPLOYEES-ACCEPTED.spec.ts`
- Notes: 

### TC-SE-WIZ-BIZ-EMPLOYEES-02-EMPTY-EMPLOYEES-REJECTED — An empty Number of Employees shows a "required" message and the step cannot be completed
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: (empty)
- Steps:
  1. Fill Business Info except Number of Employees.
  2. Click Save and Proceed.
- Expected Result: An empty Number of Employees shows a "required" message and the step cannot be completed.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-EMPLOYEES-02-EMPTY-EMPLOYEES-REJECTED.spec.ts`
- Notes: 

### TC-SE-WIZ-BIZ-EMPLOYEES-03-NON-NUMERIC-OR-NEGATIVE-EMPLOYEES-NOT-ACCEPTED — Letters, a minus sign and a decimal point in Number of Employees are not accepted
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: abc, -5, 1.5
- Steps:
  1. Type each value in Number of Employees.
  2. Read what the box keeps.
- Expected Result: Letters, a minus sign and a decimal point in Number of Employees are not accepted.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-EMPLOYEES-03-NON-NUMERIC-OR-NEGATIVE-EMPLOYEES-NOT-ACCEPTED.spec.ts`
- Notes: 

### TC-SE-WIZ-BIZ-EMPLOYEES-04-EMPLOYEES-10-DIGIT-LIMIT — Number of Employees accepts 10 digits and cuts anything longer at 10
- Priority: Medium
- Type: Edge
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: 10 and 11 digits
- Steps:
  1. Type 10 digits.
  2. Type 11 digits.
  3. Read the value kept.
- Expected Result: Number of Employees accepts 10 digits and cuts anything longer at 10.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-EMPLOYEES-04-EMPLOYEES-10-DIGIT-LIMIT.spec.ts`
- Notes: 

### TC-SE-WIZ-BIZ-EMPLOYEES-05-DECIMAL-EMPLOYEES-NOT-SILENTLY-CHANGED — A decimal point typed in Number of Employees is not silently dropped (7.5 must not become 75)
- Priority: High
- Type: Edge
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Open Business Info.
  2. Type the decimal value named in the title.
  3. Leave the box.
  4. Read the value the box keeps and any message.
- Expected Result: A decimal point typed in Number of Employees is not silently dropped (7.5 must not become 75).
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-EMPLOYEES-05-DECIMAL-EMPLOYEES-NOT-SILENTLY-CHANGED.spec.ts`
- Notes: LIVE: the "." is removed and the digits join, so the value silently becomes ten times (or more) larger (see KI-SE-017). Known defect KI-SE-017: the script asserts the correct behaviour and fails until fixed.

### TC-SE-WIZ-BIZ-HIGHTXN-06-DECIMAL-HIGHEST-SINGLE-TRANSACTION-VALUE-NOT-SILENTLY-CHANGED — A decimal point typed in Highest Single Transaction Value is not silently dropped (1000.50 must not become 100050)
- Priority: High
- Type: Edge
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Open Business Info.
  2. Type the decimal value named in the title.
  3. Leave the box.
  4. Read the value the box keeps and any message.
- Expected Result: A decimal point typed in Highest Single Transaction Value is not silently dropped (1000.50 must not become 100050).
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-HIGHTXN-06-DECIMAL-HIGHEST-SINGLE-TRANSACTION-VALUE-NOT-SILENTLY-CHANGED.spec.ts`
- Notes: LIVE: the "." is removed and the digits join, so the value silently becomes ten times (or more) larger (see KI-SE-017). Known defect KI-SE-017: the script asserts the correct behaviour and fails until fixed.

### TC-SE-WIZ-BIZ-HIGHTXN-07-HIGHEST-SINGLE-TRANSACTION-VALUE-20-DIGIT-LIMIT — Highest Single Transaction Value accepts 20 digits and cuts anything longer at 20
- Priority: Medium
- Type: Edge
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Open Business Info.
  2. Type 20 digits.
  3. Type 21 digits.
  4. Read the value kept and the box limit.
- Expected Result: Highest Single Transaction Value accepts 20 digits and cuts anything longer at 20.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-HIGHTXN-07-HIGHEST-SINGLE-TRANSACTION-VALUE-20-DIGIT-LIMIT.spec.ts`
- Notes: The box takes at most 20 characters (maxlength 20).

### TC-SE-WIZ-BIZ-LOGO-U07-BUSINESS-LOGO-REPLACE-FILE-UPDATES-NAME — Choosing a second file for Business Logo replaces the first and shows the new file name
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Open Business Info.
  2. Choose a first file.
  3. Choose a second file with another name.
  4. Read the file name shown.
- Expected Result: Choosing a second file for Business Logo replaces the first and shows the new file name.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-LOGO-U07-BUSINESS-LOGO-REPLACE-FILE-UPDATES-NAME.spec.ts`
- Notes: The file box can be used again without clearing it first (scan answered locally).

### TC-SE-WIZ-BIZ-LOGO-U08-BUSINESS-LOGO-CLEAR-FILE-REMOVES-IT-AND-REQUIRES-AGAIN — Clearing the file of Business Logo with the x icon removes it and the field is mandatory again
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Open Business Info and fill it completely, file included.
  2. Click the x icon next to the file name.
  3. Check the file is gone.
  4. Click Save and Proceed (or the Add button) and read the messages.
- Expected Result: Clearing the file of Business Logo with the x icon removes it and the field is mandatory again.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-LOGO-U08-BUSINESS-LOGO-CLEAR-FILE-REMOVES-IT-AND-REQUIRES-AGAIN.spec.ts`
- Notes: The x icon next to the file name must really remove the file (scan answered locally).

### TC-SE-WIZ-BIZ-MAXDAILY-06-DECIMAL-MAXIMUM-DAILY-VOLUME-NOT-SILENTLY-CHANGED — A decimal point typed in Maximum Daily Volume is not silently dropped (1000.50 must not become 100050)
- Priority: High
- Type: Edge
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Open Business Info.
  2. Type the decimal value named in the title.
  3. Leave the box.
  4. Read the value the box keeps and any message.
- Expected Result: A decimal point typed in Maximum Daily Volume is not silently dropped (1000.50 must not become 100050).
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-MAXDAILY-06-DECIMAL-MAXIMUM-DAILY-VOLUME-NOT-SILENTLY-CHANGED.spec.ts`
- Notes: LIVE: the "." is removed and the digits join, so the value silently becomes ten times (or more) larger (see KI-SE-017). Known defect KI-SE-017: the script asserts the correct behaviour and fails until fixed.

### TC-SE-WIZ-BIZ-MAXDAILY-07-MAXIMUM-DAILY-VOLUME-20-DIGIT-LIMIT — Maximum Daily Volume accepts 20 digits and cuts anything longer at 20
- Priority: Medium
- Type: Edge
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Open Business Info.
  2. Type 20 digits.
  3. Type 21 digits.
  4. Read the value kept and the box limit.
- Expected Result: Maximum Daily Volume accepts 20 digits and cuts anything longer at 20.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-MAXDAILY-07-MAXIMUM-DAILY-VOLUME-20-DIGIT-LIMIT.spec.ts`
- Notes: The box takes at most 20 characters (maxlength 20).

### TC-SE-WIZ-BIZ-MCC-01-COUNTRY-CODE-OPTIONS-AND-DEFAULT — The mobile country code on Business Info defaults to +971 and offers the supported codes
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: Country code list
- Steps:
  1. Open Business Info.
  2. Read the country-code list and its default.
- Expected Result: The mobile country code on Business Info defaults to +971 and offers the supported codes.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-MCC-01-COUNTRY-CODE-OPTIONS-AND-DEFAULT.spec.ts`
- Notes: 

### TC-SE-WIZ-BIZ-MOBILE-04-EIGHT-DIGITS-REJECTED-NINE-ACCEPTED — A Mobile Number of 8 digits is rejected and one of 9 digits is accepted (the box takes at most 9)
- Priority: Medium
- Type: Edge
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Open Business Info.
  2. Fill it with an 8-digit Mobile Number and click Save and Proceed.
  3. Replace it with 9 digits and click Save and Proceed.
- Expected Result: A Mobile Number of 8 digits is rejected and one of 9 digits is accepted (the box takes at most 9).
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-MOBILE-04-EIGHT-DIGITS-REJECTED-NINE-ACCEPTED.spec.ts`
- Notes: Boundary of the UAE number length (+971 selected).

### TC-SE-WIZ-BIZ-MONTHVOL-06-DECIMAL-EXPECTED-MONTHLY-TRANS-VOLUME-NOT-SILENTLY-CHANGED — A decimal point typed in Expected Monthly Trans Volume is not silently dropped (1000.50 must not become 100050)
- Priority: High
- Type: Edge
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Open Business Info.
  2. Type the decimal value named in the title.
  3. Leave the box.
  4. Read the value the box keeps and any message.
- Expected Result: A decimal point typed in Expected Monthly Trans Volume is not silently dropped (1000.50 must not become 100050).
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-MONTHVOL-06-DECIMAL-EXPECTED-MONTHLY-TRANS-VOLUME-NOT-SILENTLY-CHANGED.spec.ts`
- Notes: LIVE: the "." is removed and the digits join, so the value silently becomes ten times (or more) larger (see KI-SE-017). Known defect KI-SE-017: the script asserts the correct behaviour and fails until fixed.

### TC-SE-WIZ-BIZ-MONTHVOL-07-EXPECTED-MONTHLY-TRANS-VOLUME-20-DIGIT-LIMIT — Expected Monthly Trans Volume accepts 20 digits and cuts anything longer at 20
- Priority: Medium
- Type: Edge
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Open Business Info.
  2. Type 20 digits.
  3. Type 21 digits.
  4. Read the value kept and the box limit.
- Expected Result: Expected Monthly Trans Volume accepts 20 digits and cuts anything longer at 20.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-MONTHVOL-07-EXPECTED-MONTHLY-TRANS-VOLUME-20-DIGIT-LIMIT.spec.ts`
- Notes: The box takes at most 20 characters (maxlength 20).

### TC-SE-WIZ-BIZ-NAME-05-WHITESPACE-ONLY-BUSINESS-NAME-REJECTED — Business Name made of spaces only is treated as empty: a "required" message shows and the step cannot be completed
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: Three spaces
- Steps:
  1. Open Business Info (the earlier steps are filled with valid data).
  2. Fill every other field with valid data.
  3. Type spaces only in Business Name.
  4. Click Save and Proceed.
  5. Read the messages and check the step did not complete.
- Expected Result: Business Name made of spaces only is treated as empty: a "required" message shows and the step cannot be completed.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-NAME-05-WHITESPACE-ONLY-BUSINESS-NAME-REJECTED.spec.ts`
- Notes: Spaces are not a value: the box drops them, so the field is empty and mandatory. Known defect KI-SE-022: the script asserts the correct behaviour and fails until fixed.

### TC-SE-WIZ-BIZ-NATURE-05-WHITESPACE-ONLY-NATURE-OF-BUSINESS-REJECTED — Nature of Business made of spaces only is treated as empty: a "required" message shows and the step cannot be completed
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: Three spaces
- Steps:
  1. Open Business Info (the earlier steps are filled with valid data).
  2. Fill every other field with valid data.
  3. Type spaces only in Nature of Business.
  4. Click Save and Proceed.
  5. Read the messages and check the step did not complete.
- Expected Result: Nature of Business made of spaces only is treated as empty: a "required" message shows and the step cannot be completed.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-NATURE-05-WHITESPACE-ONLY-NATURE-OF-BUSINESS-REJECTED.spec.ts`
- Notes: Spaces are not a value: the box drops them, so the field is empty and mandatory. Known defect KI-SE-022: the script asserts the correct behaviour and fails until fixed.

### TC-SE-WIZ-BIZ-OUTLETS-01-VALID-OUTLETS-ACCEPTED — A valid Number of Entities is accepted with no validation error
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: Number of Entities: 1
- Steps:
  1. Type a valid value.
  2. Leave the box.
- Expected Result: A valid Number of Entities is accepted with no validation error.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-OUTLETS-01-VALID-OUTLETS-ACCEPTED.spec.ts`
- Notes: 

### TC-SE-WIZ-BIZ-OUTLETS-02-EMPTY-OUTLETS-REJECTED — An empty Number of Entities shows a "required" message and the step cannot be completed
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: (empty)
- Steps:
  1. Fill Business Info except Number of Entities.
  2. Click Save and Proceed.
- Expected Result: An empty Number of Entities shows a "required" message and the step cannot be completed.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-OUTLETS-02-EMPTY-OUTLETS-REJECTED.spec.ts`
- Notes: 

### TC-SE-WIZ-BIZ-OUTLETS-03-NON-NUMERIC-OR-NEGATIVE-OUTLETS-NOT-ACCEPTED — Letters, a minus sign and a decimal point in Number of Entities are not accepted
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: abc, -5, 1.5
- Steps:
  1. Type each value in Number of Entities.
  2. Read what the box keeps.
- Expected Result: Letters, a minus sign and a decimal point in Number of Entities are not accepted.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-OUTLETS-03-NON-NUMERIC-OR-NEGATIVE-OUTLETS-NOT-ACCEPTED.spec.ts`
- Notes: 

### TC-SE-WIZ-BIZ-OUTLETS-04-OUTLETS-10-DIGIT-LIMIT — Number of Entities accepts 10 digits and cuts anything longer at 10
- Priority: Medium
- Type: Edge
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: 10 and 11 digits
- Steps:
  1. Type 10 digits.
  2. Type 11 digits.
  3. Read the value kept.
- Expected Result: Number of Entities accepts 10 digits and cuts anything longer at 10.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-OUTLETS-04-OUTLETS-10-DIGIT-LIMIT.spec.ts`
- Notes: 

### TC-SE-WIZ-BIZ-OUTLETS-05-ZERO-NUMBER-OF-ENTITIES-REJECTED — Zero in Number of Entities is rejected with a message and the step cannot be completed
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: Number of Entities: 0
- Steps:
  1. Fill Business Info with 0 in Number of Entities.
  2. Click Save and Proceed.
- Expected Result: Zero in Number of Entities is rejected with a message and the step cannot be completed.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-OUTLETS-05-ZERO-NUMBER-OF-ENTITIES-REJECTED.spec.ts`
- Notes: Known defect KI-SE-013: the script asserts the correct behaviour and fails until fixed.

### TC-SE-WIZ-BIZ-OUTLETS-06-DECIMAL-ENTITIES-NOT-SILENTLY-CHANGED — A decimal point typed in Number of Entities is not silently dropped (7.5 must not become 75)
- Priority: High
- Type: Edge
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Open Business Info.
  2. Type the decimal value named in the title.
  3. Leave the box.
  4. Read the value the box keeps and any message.
- Expected Result: A decimal point typed in Number of Entities is not silently dropped (7.5 must not become 75).
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-OUTLETS-06-DECIMAL-ENTITIES-NOT-SILENTLY-CHANGED.spec.ts`
- Notes: LIVE: the "." is removed and the digits join, so the value silently becomes ten times (or more) larger (see KI-SE-017). Known defect KI-SE-017: the script asserts the correct behaviour and fails until fixed.

### TC-SE-WIZ-BIZ-TRADE-05-WHITESPACE-ONLY-COMMERCIAL-LICENSE-NUMBER-REJECTED — Commercial License Number made of spaces only is treated as empty: a "required" message shows and the step cannot be completed
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: Three spaces
- Steps:
  1. Open Business Info (the earlier steps are filled with valid data).
  2. Fill every other field with valid data.
  3. Type spaces only in Commercial License Number.
  4. Click Save and Proceed.
  5. Read the messages and check the step did not complete.
- Expected Result: Commercial License Number made of spaces only is treated as empty: a "required" message shows and the step cannot be completed.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-TRADE-05-WHITESPACE-ONLY-COMMERCIAL-LICENSE-NUMBER-REJECTED.spec.ts`
- Notes: Spaces are not a value: the box drops them, so the field is empty and mandatory.

### TC-SE-WIZ-BIZ-TRN-05-WHITESPACE-ONLY-TRN-REJECTED — TRN made of spaces only is treated as empty: a "required" message shows and the step cannot be completed
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: Three spaces
- Steps:
  1. Open Business Info (the earlier steps are filled with valid data).
  2. Fill every other field with valid data.
  3. Type spaces only in TRN.
  4. Click Save and Proceed.
  5. Read the messages and check the step did not complete.
- Expected Result: TRN made of spaces only is treated as empty: a "required" message shows and the step cannot be completed.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-TRN-05-WHITESPACE-ONLY-TRN-REJECTED.spec.ts`
- Notes: Spaces are not a value: the box drops them, so the field is empty and mandatory.

### TC-SE-WIZ-BIZ-VAT-05-WHITESPACE-ONLY-VAT-REGISTRATION-NUMBER-REJECTED — VAT Registration Number made of spaces only is treated as empty: a "required" message shows and the step cannot be completed
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: Three spaces
- Steps:
  1. Open Business Info (the earlier steps are filled with valid data).
  2. Fill every other field with valid data.
  3. Type spaces only in VAT Registration Number.
  4. Click Save and Proceed.
  5. Read the messages and check the step did not complete.
- Expected Result: VAT Registration Number made of spaces only is treated as empty: a "required" message shows and the step cannot be completed.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-VAT-05-WHITESPACE-ONLY-VAT-REGISTRATION-NUMBER-REJECTED.spec.ts`
- Notes: Spaces are not a value: the box drops them, so the field is empty and mandatory. Known defect KI-SE-022: the script asserts the correct behaviour and fails until fixed.

### TC-SE-WIZ-BIZ-WEB-04-WHITESPACE-ONLY-WEBSITE-ADDRESS-REJECTED — Website Address made of spaces only is treated as empty: a "required" message shows and the step cannot be completed
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: Three spaces
- Steps:
  1. Open Business Info (the earlier steps are filled with valid data).
  2. Fill every other field with valid data.
  3. Type spaces only in Website Address.
  4. Click Save and Proceed.
  5. Read the messages and check the step did not complete.
- Expected Result: Website Address made of spaces only is treated as empty: a "required" message shows and the step cannot be completed.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-WEB-04-WHITESPACE-ONLY-WEBSITE-ADDRESS-REJECTED.spec.ts`
- Notes: Spaces are not a value: the box drops them, so the field is empty and mandatory. Known defect KI-SE-022: the script asserts the correct behaviour and fails until fixed.

### TC-SE-WIZ-BIZ-WEB-05-HTTPS-WEBSITE-ADDRESS-ACCEPTED — A Website Address that starts with https:// is accepted and the step completes
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Fill Business Info with Website Address https://www.acme.com.
  2. Click Save and Proceed.
- Expected Result: A Website Address that starts with https:// is accepted and the step completes.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-WEB-05-HTTPS-WEBSITE-ADDRESS-ACCEPTED.spec.ts`
- Notes: A complete web address, not only the www form.

### TC-SE-WIZ-BIZ-WEB-06-WEBSITE-ADDRESS-WITH-A-SPACE-REJECTED — A Website Address with a space inside (www.ac me.com) is rejected with a message and the step cannot be completed
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Fill Business Info with Website Address "www.ac me.com".
  2. Click Save and Proceed.
- Expected Result: A Website Address with a space inside (www.ac me.com) is rejected with a message and the step cannot be completed.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-WEB-06-WEBSITE-ADDRESS-WITH-A-SPACE-REJECTED.spec.ts`
- Notes: A web address never contains a space. Known defect KI-SE-025: the script asserts the correct behaviour and fails until fixed.

### TC-SE-WIZ-BIZ-WEB-07-NON-WEB-ADDRESS-REJECTED — A Website Address that is not a web address (ftp://acme.com) is rejected with a message and the step cannot be completed
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Fill Business Info with Website Address "ftp://acme.com".
  2. Click Save and Proceed.
- Expected Result: A Website Address that is not a web address (ftp://acme.com) is rejected with a message and the step cannot be completed.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-WEB-07-NON-WEB-ADDRESS-REJECTED.spec.ts`
- Notes: Only http / https / www addresses are websites. Known defect KI-SE-025: the script asserts the correct behaviour and fails until fixed.

### TC-SE-WIZ-BIZ-YEARS-05-DECIMAL-YEARS-IN-BUSINESS-NOT-SILENTLY-CHANGED — A decimal point typed in Years in Business is not silently dropped (7.5 must not become 75)
- Priority: High
- Type: Edge
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Open Business Info.
  2. Type the decimal value named in the title.
  3. Leave the box.
  4. Read the value the box keeps and any message.
- Expected Result: A decimal point typed in Years in Business is not silently dropped (7.5 must not become 75).
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-YEARS-05-DECIMAL-YEARS-IN-BUSINESS-NOT-SILENTLY-CHANGED.spec.ts`
- Notes: LIVE: the "." is removed and the digits join, so the value silently becomes ten times (or more) larger (see KI-SE-017). Known defect KI-SE-017: the script asserts the correct behaviour and fails until fixed.

### TC-SE-WIZ-BIZ-ZIP-05-WHITESPACE-ONLY-ZIP-CODE-REJECTED — ZIP Code made of spaces only is treated as empty: a "required" message shows and the step cannot be completed
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: Three spaces
- Steps:
  1. Open Business Info (the earlier steps are filled with valid data).
  2. Fill every other field with valid data.
  3. Type spaces only in ZIP Code.
  4. Click Save and Proceed.
  5. Read the messages and check the step did not complete.
- Expected Result: ZIP Code made of spaces only is treated as empty: a "required" message shows and the step cannot be completed.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-ZIP-05-WHITESPACE-ONLY-ZIP-CODE-REJECTED.spec.ts`
- Notes: Spaces are not a value: the box drops them, so the field is empty and mandatory.

### TC-SE-WIZ-BIZ-ZIP-06-ZIP-CODE-LETTERS-AND-DIGITS-ACCEPTED-AT-MOST-10-CHARACTERS — A ZIP Code with letters and digits (AB12) is accepted and anything longer than 10 characters is cut at 10
- Priority: Medium
- Type: Edge
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Open Business Info and type 11 characters in ZIP Code.
  2. Read the value kept.
  3. Fill the step with ZIP "AB12" and click Save and Proceed.
- Expected Result: A ZIP Code with letters and digits (AB12) is accepted and anything longer than 10 characters is cut at 10.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-BIZ-ZIP-06-ZIP-CODE-LETTERS-AND-DIGITS-ACCEPTED-AT-MOST-10-CHARACTERS.spec.ts`
- Notes: Boundary of the ZIP / Area code box (maxlength 10).

### TC-SE-WIZ-CLIC-U07-COMMERCIAL-LICENSE-PROOF-REPLACE-FILE-UPDATES-NAME — Choosing a second file for Commercial License Proof replaces the first and shows the new file name
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Open Commercial License.
  2. Choose a first file.
  3. Choose a second file with another name.
  4. Read the file name shown.
- Expected Result: Choosing a second file for Commercial License Proof replaces the first and shows the new file name.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-CLIC-U07-COMMERCIAL-LICENSE-PROOF-REPLACE-FILE-UPDATES-NAME.spec.ts`
- Notes: The file box can be used again without clearing it first (scan answered locally).

### TC-SE-WIZ-CLIC-U08-COMMERCIAL-LICENSE-PROOF-CLEAR-FILE-REMOVES-IT-AND-REQUIRES-AGAIN — Clearing the file of Commercial License Proof with the x icon removes it and the field is mandatory again
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Open Commercial License and fill it completely, file included.
  2. Click the x icon next to the file name.
  3. Check the file is gone.
  4. Click Save and Proceed (or the Add button) and read the messages.
- Expected Result: Clearing the file of Commercial License Proof with the x icon removes it and the field is mandatory again.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-CLIC-U08-COMMERCIAL-LICENSE-PROOF-CLEAR-FILE-REMOVES-IT-AND-REQUIRES-AGAIN.spec.ts`
- Notes: The x icon next to the file name must really remove the file (scan answered locally).

### TC-SE-WIZ-COMP-04-YES-TO-PEP-SHOWS-REJECTION-WARNING — Answering Yes to the PEP question shows the "Application Will Be Rejected" warning
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: PEP: Yes
- Steps:
  1. Open Compliance.
  2. Answer Yes to the PEP question.
  3. Read the warning and close it.
- Expected Result: Answering Yes to the PEP question shows the "Application Will Be Rejected" warning.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-COMP-04-YES-TO-PEP-SHOWS-REJECTION-WARNING.spec.ts`
- Notes: 

### TC-SE-WIZ-COMP-05-YES-TO-SANCTIONS-A-SHOWS-REJECTION-WARNING — Answering Yes to Sanctions question A shows the "Application Will Be Rejected" warning
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: Sanctions A: Yes
- Steps:
  1. Open Compliance.
  2. Answer Yes to Sanctions question A.
  3. Read the warning and close it.
- Expected Result: Answering Yes to Sanctions question A shows the "Application Will Be Rejected" warning.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-COMP-05-YES-TO-SANCTIONS-A-SHOWS-REJECTION-WARNING.spec.ts`
- Notes: 

### TC-SE-WIZ-COMP-06-YES-TO-SANCTIONS-B-SHOWS-REJECTION-WARNING — Answering Yes to Sanctions question B shows the "Application Will Be Rejected" warning
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: Sanctions B: Yes
- Steps:
  1. Open Compliance.
  2. Answer Yes to Sanctions question B.
  3. Read the warning and close it.
- Expected Result: Answering Yes to Sanctions question B shows the "Application Will Be Rejected" warning.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-COMP-06-YES-TO-SANCTIONS-B-SHOWS-REJECTION-WARNING.spec.ts`
- Notes: 

### TC-SE-WIZ-COMP-07-UNANSWERED-PEP-BLOCKS-STEP — Leaving the PEP question unanswered blocks the step even when the other two are answered
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: PEP unanswered
- Steps:
  1. Answer the two sanctions questions No and leave PEP unanswered.
  2. Click Save and Proceed.
- Expected Result: Leaving the PEP question unanswered blocks the step even when the other two are answered.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-COMP-07-UNANSWERED-PEP-BLOCKS-STEP.spec.ts`
- Notes: 

### TC-SE-WIZ-COMP-08-UNANSWERED-SANCTIONS-A-BLOCKS-STEP — Leaving Sanctions question A unanswered blocks the step even when the other two are answered
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: Sanctions A unanswered
- Steps:
  1. Answer PEP and Sanctions B No and leave Sanctions A unanswered.
  2. Click Save and Proceed.
- Expected Result: Leaving Sanctions question A unanswered blocks the step even when the other two are answered.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-COMP-08-UNANSWERED-SANCTIONS-A-BLOCKS-STEP.spec.ts`
- Notes: 

### TC-SE-WIZ-COMP-09-UNANSWERED-SANCTIONS-B-BLOCKS-STEP — Leaving Sanctions question B unanswered blocks the step even when the other two are answered
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: Sanctions B unanswered
- Steps:
  1. Answer PEP and Sanctions A No and leave Sanctions B unanswered.
  2. Click Save and Proceed.
- Expected Result: Leaving Sanctions question B unanswered blocks the step even when the other two are answered.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-COMP-09-UNANSWERED-SANCTIONS-B-BLOCKS-STEP.spec.ts`
- Notes: 

### TC-SE-WIZ-INV-BOTH01-NO-TEMPLATE-BLOCKS-STEP-WITH-TWO-MESSAGES — Save and Proceed with no template attached shows a message for each template and the step cannot be completed
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Open Upload Invoice Templates.
  2. Click Save and Proceed without any file.
- Expected Result: Save and Proceed with no template attached shows a message for each template and the step cannot be completed.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-INV-BOTH01-NO-TEMPLATE-BLOCKS-STEP-WITH-TWO-MESSAGES.spec.ts`
- Notes: Both templates are mandatory.

### TC-SE-WIZ-INV-CSV-TEMPLATE-U02-INVOICE-CSV-TEMPLATE-REQUIRED — Invoice CSV Template is mandatory: with only the other template attached the step cannot be completed
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Open Upload Invoice Templates.
  2. Attach only the PDF template.
  3. Click Save and Proceed.
- Expected Result: Invoice CSV Template is mandatory: with only the other template attached the step cannot be completed.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-INV-CSV-TEMPLATE-U02-INVOICE-CSV-TEMPLATE-REQUIRED.spec.ts`
- Notes: LIVE: both templates are mandatory; the message reads "Invoice Template (PDF) is required." / "Invoice Template (CSV) is required.".

### TC-SE-WIZ-INV-CSV-TEMPLATE-U07-INVOICE-CSV-TEMPLATE-REPLACE-FILE-UPDATES-NAME — Choosing a second file for Invoice CSV Template replaces the first and shows the new file name
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Open Upload Invoice Templates.
  2. Choose a first file.
  3. Choose a second file with another name.
  4. Read the file name shown.
- Expected Result: Choosing a second file for Invoice CSV Template replaces the first and shows the new file name.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-INV-CSV-TEMPLATE-U07-INVOICE-CSV-TEMPLATE-REPLACE-FILE-UPDATES-NAME.spec.ts`
- Notes: The file box can be used again without clearing it first (scan answered locally).

### TC-SE-WIZ-INV-CSV-TEMPLATE-U08-INVOICE-CSV-TEMPLATE-CLEAR-FILE-REMOVES-IT-AND-REQUIRES-AGAIN — Clearing the file of Invoice CSV Template with the x icon removes it and the field is mandatory again
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Open Upload Invoice Templates and fill it completely, file included.
  2. Click the x icon next to the file name.
  3. Check the file is gone.
  4. Click Save and Proceed (or the Add button) and read the messages.
- Expected Result: Clearing the file of Invoice CSV Template with the x icon removes it and the field is mandatory again.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-INV-CSV-TEMPLATE-U08-INVOICE-CSV-TEMPLATE-CLEAR-FILE-REMOVES-IT-AND-REQUIRES-AGAIN.spec.ts`
- Notes: The x icon next to the file name must really remove the file (scan answered locally).

### TC-SE-WIZ-INV-CSV-TEMPLATE-U09-PDF-FILE-REJECTED — A PDF file chosen for the Invoice CSV Template is refused with "Only CSV allowed" and is not attached
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Open Upload Invoice Templates.
  2. Choose a file of the other format.
  3. Read the message and check nothing is attached.
- Expected Result: A PDF file chosen for the Invoice CSV Template is refused with "Only CSV allowed" and is not attached.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-INV-CSV-TEMPLATE-U09-PDF-FILE-REJECTED.spec.ts`
- Notes: Each template slot accepts only its own format.

### TC-SE-WIZ-INV-PDF-TEMPLATE-U02-INVOICE-PDF-TEMPLATE-REQUIRED — Invoice PDF Template is mandatory: with only the other template attached the step cannot be completed
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Open Upload Invoice Templates.
  2. Attach only the CSV template.
  3. Click Save and Proceed.
- Expected Result: Invoice PDF Template is mandatory: with only the other template attached the step cannot be completed.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-INV-PDF-TEMPLATE-U02-INVOICE-PDF-TEMPLATE-REQUIRED.spec.ts`
- Notes: LIVE: both templates are mandatory; the message reads "Invoice Template (PDF) is required." / "Invoice Template (CSV) is required.".

### TC-SE-WIZ-INV-PDF-TEMPLATE-U07-INVOICE-PDF-TEMPLATE-REPLACE-FILE-UPDATES-NAME — Choosing a second file for Invoice PDF Template replaces the first and shows the new file name
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Open Upload Invoice Templates.
  2. Choose a first file.
  3. Choose a second file with another name.
  4. Read the file name shown.
- Expected Result: Choosing a second file for Invoice PDF Template replaces the first and shows the new file name.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-INV-PDF-TEMPLATE-U07-INVOICE-PDF-TEMPLATE-REPLACE-FILE-UPDATES-NAME.spec.ts`
- Notes: The file box can be used again without clearing it first (scan answered locally).

### TC-SE-WIZ-INV-PDF-TEMPLATE-U08-INVOICE-PDF-TEMPLATE-CLEAR-FILE-REMOVES-IT-AND-REQUIRES-AGAIN — Clearing the file of Invoice PDF Template with the x icon removes it and the field is mandatory again
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Open Upload Invoice Templates and fill it completely, file included.
  2. Click the x icon next to the file name.
  3. Check the file is gone.
  4. Click Save and Proceed (or the Add button) and read the messages.
- Expected Result: Clearing the file of Invoice PDF Template with the x icon removes it and the field is mandatory again.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-INV-PDF-TEMPLATE-U08-INVOICE-PDF-TEMPLATE-CLEAR-FILE-REMOVES-IT-AND-REQUIRES-AGAIN.spec.ts`
- Notes: The x icon next to the file name must really remove the file (scan answered locally).

### TC-SE-WIZ-INV-PDF-TEMPLATE-U09-CSV-FILE-REJECTED — A CSV file chosen for the Invoice PDF Template is refused with a format message and is not attached
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Open Upload Invoice Templates.
  2. Choose a file of the other format.
  3. Read the message and check nothing is attached.
- Expected Result: A CSV file chosen for the Invoice PDF Template is refused with a format message and is not attached.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-INV-PDF-TEMPLATE-U09-CSV-FILE-REJECTED.spec.ts`
- Notes: Each template slot accepts only its own format.

### TC-SE-WIZ-NAV-01-SIGNED-OUT-WIZARD-REDIRECTS-TO-LOGIN — Opening the onboarding wizard address without being signed in goes to the login page
- Priority: High
- Type: Negative
- Preconditions: No login.
- Test Data: No session
- Steps:
  1. Open /airlines/onBoarding in a browser with no login.
  2. Check the page that loads.
- Expected Result: Opening the onboarding wizard address without being signed in goes to the login page.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-NAV-01-SIGNED-OUT-WIZARD-REDIRECTS-TO-LOGIN.spec.ts`
- Notes: 

### TC-SE-WIZ-NAV-02-WIZARD-FITS-MOBILE-SCREEN — On a phone-sized screen the onboarding wizard has no sideways scroll and its Business Info step is usable
- Priority: Medium
- Type: Edge
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: Screen 390 x 844
- Steps:
  1. Open the wizard on a phone-sized screen.
  2. Check scrolling and fill the first step.
- Expected Result: On a phone-sized screen the onboarding wizard has no sideways scroll and its Business Info step is usable.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-NAV-02-WIZARD-FITS-MOBILE-SCREEN.spec.ts`
- Notes: 

### TC-SE-WIZ-NAV-03-REFRESH-KEEPS-POPUP-DRAFT-VALUES — Refreshing the onboarding wizard keeps the Business Name, Address Line 1 and City from the Add New Entity pop-up
- Priority: Medium
- Type: Edge
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: Browser refresh
- Steps:
  1. Open the wizard from a pop-up draft.
  2. Refresh the browser.
  3. Read Business Name, Address Line 1 and City.
- Expected Result: Refreshing the onboarding wizard keeps the Business Name, Address Line 1 and City from the Add New Entity pop-up.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-NAV-03-REFRESH-KEEPS-POPUP-DRAFT-VALUES.spec.ts`
- Notes: 

### TC-SE-WIZ-REVIEW-06-DOCUMENT-DOWNLOAD-BUTTONS-WORK — Every download button on Review & Submit downloads or opens its document
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: All uploaded files
- Steps:
  1. Fill every step and reach Review & Submit.
  2. Click every download button.
  3. Check each gives a file.
- Expected Result: Every download button on Review & Submit downloads or opens its document.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-REVIEW-06-DOCUMENT-DOWNLOAD-BUTTONS-WORK.spec.ts`
- Notes: 

### TC-SE-WIZ-SAVE-01-SERVER-ERROR-SHOWS-MESSAGE-AND-KEEPS-DATA — When the server fails (HTTP 500) on Save and Proceed a message is shown, the user stays on Business Info and nothing typed is lost
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Fill Business Info.
  2. Make the save answer HTTP 500 (simulated locally) and click Save and Proceed.
  3. Read the message box, close it and check the typed data.
- Expected Result: When the server fails (HTTP 500) on Save and Proceed a message is shown, the user stays on Business Info and nothing typed is lost.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-SAVE-01-SERVER-ERROR-SHOWS-MESSAGE-AND-KEEPS-DATA.spec.ts`
- Notes: The server answer is simulated locally; nothing is created.

### TC-SE-WIZ-SAVE-02-SERVER-REJECTION-MESSAGE-SHOWN — When the server refuses the save with a reason (a repeated Commercial License Number) the reason is shown and the step is not completed
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Fill Business Info.
  2. Make the save answer HTTP 400 "Commercial license number already exists" (simulated locally) and click Save and Proceed.
  3. Read the message box.
- Expected Result: When the server refuses the save with a reason (a repeated Commercial License Number) the reason is shown and the step is not completed.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-SAVE-02-SERVER-REJECTION-MESSAGE-SHOWN.spec.ts`
- Notes: Covers the screen side of the "duplicate" cases that cannot be tested with a real save. The server answer is simulated locally.

### TC-SE-WIZ-SAVE-03-NETWORK-FAILURE-SHOWS-A-MESSAGE — When the connection fails on Save and Proceed the user is told so and nothing typed is lost
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Fill Business Info.
  2. Make the save connection fail (simulated locally) and click Save and Proceed.
  3. Read the message box.
- Expected Result: When the connection fails on Save and Proceed the user is told so and nothing typed is lost.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-SAVE-03-NETWORK-FAILURE-SHOWS-A-MESSAGE.spec.ts`
- Notes: LIVE: a message box opens with only an OK button and no text (see KI-SE-020). The failure is simulated locally. Known defect KI-SE-020: the script asserts the correct behaviour and fails until fixed.

### TC-SE-WIZ-SAVE-04-EXPIRED-SESSION-SENDS-USER-TO-LOGIN — When the session has expired (HTTP 401) on Save and Proceed the user is taken to the login page
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Fill Business Info.
  2. Make the save answer HTTP 401 (simulated locally) and click Save and Proceed.
  3. Check the page that loads.
- Expected Result: When the session has expired (HTTP 401) on Save and Proceed the user is taken to the login page.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-SAVE-04-EXPIRED-SESSION-SENDS-USER-TO-LOGIN.spec.ts`
- Notes: The 401 is simulated locally; the real session is untouched.

### TC-SE-WIZ-SAVE-05-DOUBLE-CLICK-SAVES-ONCE — Double-clicking Save and Proceed sends one save, not two
- Priority: Medium
- Type: Edge
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Fill Business Info.
  2. Double-click Save and Proceed.
  3. Count the save requests.
- Expected Result: Double-clicking Save and Proceed sends one save, not two.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-SAVE-05-DOUBLE-CLICK-SAVES-ONCE.spec.ts`
- Notes: The save is answered locally and counted.

### TC-SE-WIZ-SH-DOB-05-IMPLAUSIBLE-OLD-DATE-OF-BIRTH-REJECTED — A stakeholder Date of Birth in 1880 (a person aged 146) is rejected with a message and no stakeholder is added
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Fill the stakeholder form with Date of Birth 1880-01-01.
  2. Click ADD STAKEHOLDER.
- Expected Result: A stakeholder Date of Birth in 1880 (a person aged 146) is rejected with a message and no stakeholder is added.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-SH-DOB-05-IMPLAUSIBLE-OLD-DATE-OF-BIRTH-REJECTED.spec.ts`
- Notes: LIVE: the date box has no earliest date (see KI-SE-019). Known defect KI-SE-019: the script asserts the correct behaviour and fails until fixed.

### TC-SE-WIZ-SH-IDCOPY-U07-STAKEHOLDER-ID-COPY-REPLACE-FILE-UPDATES-NAME — Choosing a second file for Stakeholder ID Copy replaces the first and shows the new file name
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Open Stakeholder Details.
  2. Choose a first file.
  3. Choose a second file with another name.
  4. Read the file name shown.
- Expected Result: Choosing a second file for Stakeholder ID Copy replaces the first and shows the new file name.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-SH-IDCOPY-U07-STAKEHOLDER-ID-COPY-REPLACE-FILE-UPDATES-NAME.spec.ts`
- Notes: The file box can be used again without clearing it first (scan answered locally).

### TC-SE-WIZ-SH-IDCOPY-U08-STAKEHOLDER-ID-COPY-CLEAR-FILE-REMOVES-IT-AND-REQUIRES-AGAIN — Clearing the file of Stakeholder ID Copy with the x icon removes it and the field is mandatory again
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Open Stakeholder Details and fill it completely, file included.
  2. Click the x icon next to the file name.
  3. Check the file is gone.
  4. Click Save and Proceed (or the Add button) and read the messages.
- Expected Result: Clearing the file of Stakeholder ID Copy with the x icon removes it and the field is mandatory again.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-SH-IDCOPY-U08-STAKEHOLDER-ID-COPY-CLEAR-FILE-REMOVES-IT-AND-REQUIRES-AGAIN.spec.ts`
- Notes: The x icon next to the file name must really remove the file (scan answered locally).

### TC-SE-WIZ-SH-IDTYPE-04-CHANGING-ID-TYPE-REVALIDATES-ID-NUMBER — A passport number typed first and then switched to ID Type Emirates ID does not add a stakeholder
- Priority: Medium
- Type: Edge
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Choose ID Type Passport and type ID Number A1234567 in the stakeholder form.
  2. Switch ID Type to Emirates ID.
  3. Click ADD STAKEHOLDER.
- Expected Result: A passport number typed first and then switched to ID Type Emirates ID does not add a stakeholder.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-SH-IDTYPE-04-CHANGING-ID-TYPE-REVALIDATES-ID-NUMBER.spec.ts`
- Notes: A number typed for one ID type must not slip through as another.

### TC-SE-WIZ-SH-NAME-05-WHITESPACE-ONLY-STAKEHOLDER-NAME-REJECTED — Stakeholder Name made of spaces only is treated as empty: a "required" message shows and the step cannot be completed
- Priority: High
- Type: Negative
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: Three spaces
- Steps:
  1. Open Stakeholder Details (the earlier steps are filled with valid data).
  2. Fill every other field with valid data.
  3. Type spaces only in Stakeholder Name.
  4. Click ADD STAKEHOLDER / Add Account.
  5. Read the messages and check the step did not complete.
- Expected Result: Stakeholder Name made of spaces only is treated as empty: a "required" message shows and the step cannot be completed.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-SH-NAME-05-WHITESPACE-ONLY-STAKEHOLDER-NAME-REJECTED.spec.ts`
- Notes: Spaces are not a value: the box drops them, so the field is empty and mandatory.

### TC-SE-WIZ-SH-NAME-06-NAME-WITH-ACCENT-APOSTROPHE-HYPHEN-KEPT — Stakeholder Name keeps legitimate characters (José Müller, O'Brien-Smith) as typed, or the box says why it cannot
- Priority: High
- Type: Edge
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Open Stakeholder Details.
  2. Type each of the names listed in the title, one after the other.
  3. Leave the box after each one.
  4. Compare what the box shows with what was typed.
- Expected Result: Stakeholder Name keeps legitimate characters (José Müller, O'Brien-Smith) as typed, or the box says why it cannot.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-SH-NAME-06-NAME-WITH-ACCENT-APOSTROPHE-HYPHEN-KEPT.spec.ts`
- Notes: A real name is not altered silently. LIVE: "José Müller" becomes "Jos Mller" and "O'Brien-Smith" becomes "OBrienSmith" with no message (see KI-SE-016). Known defect KI-SE-016: the script asserts the correct behaviour and fails until fixed.

### TC-SE-WIZ-SH-SHARE-05-DECIMAL-SHARE-NOT-SILENTLY-CHANGED — A decimal point typed in Share Percentage is not silently dropped (33.5 must not become 335)
- Priority: High
- Type: Edge
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Open Stakeholder Details.
  2. Type the decimal value named in the title.
  3. Leave the box.
  4. Read the value the box keeps and any message.
- Expected Result: A decimal point typed in Share Percentage is not silently dropped (33.5 must not become 335).
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-SH-SHARE-05-DECIMAL-SHARE-NOT-SILENTLY-CHANGED.spec.ts`
- Notes: Same family as KI-SE-017 if the share box strips the point; the script records what the box does. Known defect KI-SE-017: the script asserts the correct behaviour and fails until fixed.

### TC-SE-WIZ-UI-ADMIN-01-ACCOUNT-ADMIN-LABELS-MARKERS-AND-LIMITS — Account Admin Details shows every field with its label, a * on each mandatory field and the expected length limit
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Open the step.
  2. Read every field label / placeholder and each length limit.
  3. Compare with the expected list (see the script).
- Expected Result: Account Admin Details shows every field with its label, a * on each mandatory field and the expected length limit.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-UI-ADMIN-01-ACCOUNT-ADMIN-LABELS-MARKERS-AND-LIMITS.spec.ts`
- Notes: Ground truth of the screen captured 2026-10-14: every mandatory field is marked with * in its placeholder, the optional one is not, and each box has its length limit.

### TC-SE-WIZ-UI-AS-01-SIGNATORY-LABELS-MARKERS-AND-LIMITS — Authorized Signatory Details shows every field with its label, a * on each mandatory field and the expected length limit
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Open the step.
  2. Read every field label / placeholder and each length limit.
  3. Compare with the expected list (see the script).
- Expected Result: Authorized Signatory Details shows every field with its label, a * on each mandatory field and the expected length limit.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-UI-AS-01-SIGNATORY-LABELS-MARKERS-AND-LIMITS.spec.ts`
- Notes: Ground truth of the screen captured 2026-10-14: every mandatory field is marked with * in its placeholder, the optional one is not, and each box has its length limit.

### TC-SE-WIZ-UI-BANK-01-BANK-ACCOUNT-LABELS-MARKERS-AND-LIMITS — Bank Account Details shows every field with its label, a * on each mandatory field (Swift/BIC has none) and the expected length limit
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Open the step.
  2. Read every field label / placeholder and each length limit.
  3. Compare with the expected list (see the script).
- Expected Result: Bank Account Details shows every field with its label, a * on each mandatory field (Swift/BIC has none) and the expected length limit.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-UI-BANK-01-BANK-ACCOUNT-LABELS-MARKERS-AND-LIMITS.spec.ts`
- Notes: Ground truth of the screen captured 2026-10-14: every mandatory field is marked with * in its placeholder, the optional one is not, and each box has its length limit.

### TC-SE-WIZ-UI-BIZ-01-BUSINESS-INFO-LABELS-MARKERS-AND-LIMITS — Business Info shows every field with its label, a * on each mandatory field (Address Line 2 has none) and the expected length limit
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Open the step.
  2. Read every field label / placeholder and each length limit.
  3. Compare with the expected list (see the script).
- Expected Result: Business Info shows every field with its label, a * on each mandatory field (Address Line 2 has none) and the expected length limit.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-UI-BIZ-01-BUSINESS-INFO-LABELS-MARKERS-AND-LIMITS.spec.ts`
- Notes: Ground truth of the screen captured 2026-10-14: every mandatory field is marked with * in its placeholder, the optional one is not, and each box has its length limit.

### TC-SE-WIZ-UI-SH-01-STAKEHOLDER-LABELS-MARKERS-AND-LIMITS — Stakeholder Details shows every field with its label, a * on each mandatory field and the expected length limit
- Priority: Medium
- Type: Positive
- Preconditions: Supplier logged in, onboarding wizard open at the relevant step (earlier steps filled locally). Nothing is saved in UAT: the save and the virus scan are answered locally.
- Test Data: See the script
- Steps:
  1. Open the step.
  2. Read every field label / placeholder and each length limit.
  3. Compare with the expected list (see the script).
- Expected Result: Stakeholder Details shows every field with its label, a * on each mandatory field and the expected length limit.
- Automation script path: `source/web/chrome/specs/Supplier Entity/SE-WIZ-UI-SH-01-STAKEHOLDER-LABELS-MARKERS-AND-LIMITS.spec.ts`
- Notes: Ground truth of the screen captured 2026-10-14: every mandatory field is marked with * in its placeholder, the optional one is not, and each box has its length limit.


## Removed on 2026-10-15 (owner request: weak, duplicate and invalid test cases)

The scripts and test-case entries below were deleted after the Supplier Entity audit. Copies of the scripts were kept outside the repository. Manual cases that were removed are no longer covered here; they are listed so nothing disappears silently.

**Duplicates (4):** SE-WIZ-BIZ-COUNTRY-01 (contained in COUNTRY-03), SE-WIZ-BIZ-VOLCUR-01 (the five per-field currency scripts check the same lists), SE-ADDENT-CUR-03 (CUR-01 and CUR-02 cover the one-option list), SE-ENT-EYE-01 (contained in EYE-02).
**Weak (9):** the five SE-WIZ-BIZ-*-05-*-CONSISTENCY-HANDLED scripts, SE-WIZ-AS-DOB-04 and SE-WIZ-SH-DOB-04 (UNDERAGE ... HANDLED), SE-ENT-CHIP-01 (these could not fail: they only recorded what the page did), SE-WIZ-BANK-IBAN-CHECKSUM01 (its value was malformed, not a checksum failure, and duplicated IBAN-03).
**Invalid (13) — the manual case describes something the live app does not have:** SE-ADDENT-EMAIL-01 and -02 (no e-mail field in the pop-up, OQ-1), SE-WIZ-CLIC-EXP01..03 (no expiry date field), SE-WIZ-SH-NAT-03, SE-WIZ-SH-RES-03, SE-WIZ-AS-NAT-03, SE-WIZ-AS-RES-03, SE-WIZ-BANK-EMIRATE-03, SE-WIZ-ADMIN-NAME-03 (free-text boxes, no option list), SE-WIZ-ADMIN-SELECT01 and SE-WIZ-ADMIN-EMAIL01 (no admin dropdown or pre-fill).

All files removed:
- SE-WIZ-BIZ-COUNTRY-01-VALID-COUNTRY-ACCEPTED
- SE-WIZ-BIZ-VOLCUR-01-VOLUME-CURRENCY-FIELDS-DEFAULT-AED
- SE-ADDENT-CUR-03-CURRENCY-LIST-SHOWS-AED-ONLY-WITHOUT-DUPLICATES
- SE-ENT-EYE-01-UNMASK-AND-REMASK-LICENSE-NUMBER
- SE-WIZ-BIZ-ANNUAL-05-ANNUAL-PROJECTED-VOLUME-CONSISTENCY-HANDLED
- SE-WIZ-BIZ-MONTHVOL-05-EXPECTED-MONTHLY-TRANS-VOLUME-CONSISTENCY-HANDLED
- SE-WIZ-BIZ-AVGVAL-05-AVERAGE-TRANSACTION-VALUE-CONSISTENCY-HANDLED
- SE-WIZ-BIZ-MAXDAILY-05-MAXIMUM-DAILY-VOLUME-CONSISTENCY-HANDLED
- SE-WIZ-BIZ-HIGHTXN-05-HIGHEST-SINGLE-TRANSACTION-VALUE-CONSISTENCY-HANDLED
- SE-WIZ-AS-DOB-04-UNDERAGE-DATE-OF-BIRTH-HANDLED
- SE-WIZ-SH-DOB-04-UNDERAGE-DATE-OF-BIRTH-HANDLED
- SE-ENT-CHIP-01-BUYER-CHIP-CLICK-KEEPS-PAGE-WORKING
- SE-WIZ-BANK-IBAN-CHECKSUM01-IBAN-CHECKSUM-INVALID-REJECTED
- SE-ADDENT-EMAIL-01-VALID-BUSINESS-EMAIL-ACCEPTED
- SE-ADDENT-EMAIL-02-INVALID-BUSINESS-EMAIL-REJECTED
- SE-WIZ-CLIC-EXP01-COMMERCIAL-LICENSE-EXPIRY-BLOCKED
- SE-WIZ-CLIC-EXP02-COMMERCIAL-LICENSE-EXPIRY-BLOCKED
- SE-WIZ-CLIC-EXP03-COMMERCIAL-LICENSE-EXPIRY-BLOCKED
- SE-WIZ-SH-NAT-03-NATIONALITY-OPTIONS-BLOCKED
- SE-WIZ-SH-RES-03-RESIDENCY-OPTIONS-BLOCKED
- SE-WIZ-AS-NAT-03-NATIONALITY-OPTIONS-BLOCKED
- SE-WIZ-AS-RES-03-RESIDENCY-OPTIONS-BLOCKED
- SE-WIZ-BANK-EMIRATE-03-BANK-EMIRATE-OPTIONS-BLOCKED
- SE-WIZ-ADMIN-NAME-03-ADMIN-NAME-OPTIONS-BLOCKED
- SE-WIZ-ADMIN-SELECT01-EXISTING-ADMIN-AUTO-FILL-BLOCKED
- SE-WIZ-ADMIN-EMAIL01-ADMIN-EMAIL-PRE-FILL-BLOCKED
