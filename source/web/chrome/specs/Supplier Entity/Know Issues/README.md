# Know Issues — Supplier Entity

Defects and observations found while building and running the Supplier Entity suite on UAT (2026-10-13, Chrome, Supplier PRODUBAI AIRLINES - Dubai, run 2026-10-13T11-54-52-650Z).
Each issue has its own file, a screenshot taken by the run, the manual test case it relates to and the automated script that reproduces it.
The scripts for these issues are tagged `@known-defect`: they assert the CORRECT behaviour, so they fail until the issue is fixed (and are reported separately, not as new regressions).
IDs use the prefix `KI-SE-` so they never clash with the Help module's `KI-001..008`.
**These issues are NOT raised with the development team yet (owner decision 2026-10-13): they are only captured here. They will be raised together once all the modules are finished.**
When an issue is fixed, remove the tag from the script and the "(known defect)" note in the scenario catalog, and set the issue status to Closed here.

| ID | Issue | Severity | Area | Script (first words of the ID; full IDs inside each file) | Status |
|---|---|---|---|---|---|
| [KI-SE-001](KI-SE-001.md) | "Pending PSP" tile shows 2 although only one entity is not PSP verified | Medium | Entity > summary tiles | SE-ENT-STATS-01-SUMMARY-TILES-MATCH-CARDS | Open |
| [KI-SE-002](KI-SE-002.md) | An entity that is not approved has no status badge on its card | Medium | Entity > card header | SE-ENT-CARD-02-BADGE-MATCHES-ACTUAL-STATUS | Open |
| [KI-SE-003](KI-SE-003.md) | The Customer ID of the approved entity PRODUBAI AIRLINES is empty | Medium | Entity > card > Basic Information | SE-ENT-CARD-03-BASIC-INFO-FIELDS-COMPLETE | Open |
| [KI-SE-004](KI-SE-004.md) | A document that cannot be loaded gives the user no message | Low | Entity > card > Uploaded Documents | SE-ENT-CARD-09-BROKEN-DOCUMENT-SHOWS-GRACEFUL-ERROR | Open |
| [KI-SE-005](KI-SE-005.md) | Add New Entity opens the full onboarding wizard instead of adding the entity to the list | High | Entity > Add New Entity | SE-ENT-DEFECT-01-SUBMIT-ADDS-ENTITY-ON-LIST | Open |
| [KI-SE-006](KI-SE-006.md) | When the entity list cannot be loaded the page says "No Entities found" | High | Entity > list | SE-ENT-API-01 | Open |
| [KI-SE-007](KI-SE-007.md) | Add New Entity inside Entity Selection closes the pop-up and opens nothing | Medium | Entity Selection (Change Entity) | SE-ENT-SELECT-03 | Open |
| [KI-SE-008](KI-SE-008.md) | Submitting Add New Entity as a Buyer opens nothing and adds no card | High | Add New Entity | SE-ADDENT-TYPE-03 | Open |
| [KI-SE-009](KI-SE-009.md) | Spaces only are accepted in Business Name, Address and City of the pop-up | Medium | Add New Entity | SE-ADDENT-NAME-05, SE-ADDENT-ADDR-05, SE-ADDENT-CITY-05 | Open |
| [KI-SE-010](KI-SE-010.md) | A too-short Business Name says "required" instead of explaining the minimum length | Low | Add New Entity | SE-ADDENT-NAME-07 | Open |
| [KI-SE-011](KI-SE-011.md) | Admin Email ID has no length limit | Low | Wizard > Account Admin | SE-WIZ-ADMIN-MAIL | Open |
| [KI-SE-012](KI-SE-012.md) | The trash icon on a bank account row does nothing | High | Wizard > Bank Account Details | SE-WIZ-BANK-DEL | Open |
| [KI-SE-013](KI-SE-013.md) | Number of Entities accepts 0 | Low | Wizard > Business Info | SE-WIZ-BIZ-OUTLETS | Open |
| [KI-SE-014](KI-SE-014.md) | The pop-up City keeps digits and punctuation but the wizard City keeps letters only | Medium | Add New Entity > wizard | SE-ADDENT-CITY-06 | Open |
| [KI-SE-015](KI-SE-015.md) | A double-click on Add Entity leaves the user on the Entity page with no wizard | Medium | Add New Entity | SE-ADDENT-SUBMIT-02 | Open |
| [KI-SE-016](KI-SE-016.md) | Names lose accented letters, apostrophes, hyphens, "&", "." and digits without any message | High | Wizard > Stakeholder / Signatory / Admin Name and Bank Account Name | SE-WIZ-SH-NAME, SE-WIZ-AS-NAME, SE-WIZ-ADMIN-NAME, SE-WIZ-BANK-ACCNAME | Open |
| [KI-SE-017](KI-SE-017.md) | A decimal point typed in a number box is removed silently, so the value grows ten times or more | High | Wizard > Business Info (five volume boxes, Years in Business, Number of Entities, Number of Employees) and Share Percentage | SE-WIZ-BIZ-ANNUAL, SE-WIZ-BIZ-MONTHVOL, SE-WIZ-BIZ-AVGVAL, SE-WIZ-BIZ-MAXDAILY, SE-WIZ-BIZ-HIGHTXN, SE-WIZ-BIZ-YEARS, SE-WIZ-BIZ-EMPLOYEES, SE-WIZ-BIZ-OUTLETS | Open |
| [KI-SE-018](KI-SE-018.md) | Authorized Signatory Email ID accepts an address without a domain extension (user@x) | Medium | Wizard > Authorized Signatory | SE-WIZ-AS-EMAIL | Open |
| [KI-SE-019](KI-SE-019.md) | A Date of Birth in 1880 is accepted (no earliest date) | Medium | Wizard > Stakeholder and Authorized Signatory | SE-WIZ-AS-DOB, SE-WIZ-SH-DOB | Open |
| [KI-SE-020](KI-SE-020.md) | A lost connection on Save and Proceed gives an empty message box | Medium | Wizard > all steps | SE-WIZ-SAVE-03 | Open |
| [KI-SE-021](KI-SE-021.md) | A Business Name of digits only or symbols only is accepted in the pop-up | Low | Add New Entity | SE-ADDENT-NAME-08 | Open |
| [KI-SE-022](KI-SE-022.md) | Spaces only in some wizard boxes block the step with no message under the box | Medium | Wizard > Business Info | SE-WIZ-BIZ-NAME, SE-WIZ-BIZ-ADDR1, SE-WIZ-BIZ-NATURE, SE-WIZ-BIZ-VAT, SE-WIZ-BIZ-WEB | Open |
| [KI-SE-023](KI-SE-023.md) | An IBAN pasted with spaces is cut short | High | Wizard > Bank Account Details | SE-WIZ-BANK-IBAN | Open |
| [KI-SE-024](KI-SE-024.md) | A trailing space in the pop-up Business Name is carried into the wizard | Low | Add New Entity > wizard | SE-ADDENT-NAME-09 | Open |
| [KI-SE-025](KI-SE-025.md) | Website Address accepts any text | Medium | Wizard > Business Info | SE-WIZ-BIZ-WEB, SE-WIZ-BIZ-WEB | Open |
| [KI-SE-026](KI-SE-026.md) | Every upload accepts a corrupted file that only has a valid extension | Medium | Onboarding wizard > uploads | SE-WIZ-ADMIN-EIDCOPY, SE-WIZ-AOA-U06, SE-WIZ-BANK-LETTER, SE-WIZ-BIZ-LOGO, SE-WIZ-CLIC-U06, SE-WIZ-INV-CSV, SE-WIZ-INV-PDF, SE-WIZ-SH-IDCOPY | Open |
| [KI-SE-027](KI-SE-027.md) | Invalid or empty values in Business Info, IDs and bank boxes show no message under the box | Medium | Onboarding wizard > Business Info / Signatory / Stakeholder / Bank | SE-WIZ-AS-IDNUM, SE-WIZ-BANK-ACCNUM, SE-WIZ-BANK-IBAN, SE-WIZ-BIZ-NAME, SE-WIZ-BIZ-TRADE, SE-WIZ-BIZ-TRN, SE-WIZ-BIZ-VAT, SE-WIZ-BIZ-ZIP, SE-WIZ-SH-IDNUM | Open |
| [KI-SE-028](KI-SE-028.md) | Script text typed in Business Name, Address Lines or Nature of Business is kept as typed | Low | Onboarding wizard > Business Info | SE-WIZ-BANK-BRANCH, SE-WIZ-BIZ-ADDR1, SE-WIZ-BIZ-ADDR2, SE-WIZ-BIZ-NAME, SE-WIZ-BIZ-NATURE | Open |
| [KI-SE-029](KI-SE-029.md) | Stakeholder shares adding up to 120% are accepted | High | Onboarding wizard > Stakeholder Details | SE-WIZ-SH-SHARE | Open |
| [KI-SE-030](KI-SE-030.md) | The profile completion percentage does not rise at every step | Low | Onboarding wizard > stepper | SE-WIZ-STEP-01 | Open |
| [KI-SE-031](KI-SE-031.md) | Incomplete Compliance declarations are blocked without saying what is missing | Medium | Onboarding wizard > Compliance | SE-WIZ-COMP-02 | Open |

## Observations (not defects, no failing script)

- The manual cases TC_ENT_CARD_04 and TC_ENT_CARD_06 describe the page differently from the live app (verifier names are in Contact Information, not Verification Status; the Connected Buyers count can exceed the three chips shown). The scripts assert the live behaviour; see the Plan.
- The overlap of labels seen in the manual recording (TC_ENT_DEFECT_05) does not reproduce in UAT at 1440x900 (the script passes).

## Open questions for the owner

- **OQ-1 Is the Business Email Address field meant to be in the Add New Entity pop-up?** The manual cases TC_ADDENT_EMAIL_01/02 expect it; the UAT pop-up has Business Name, Address, City, Currency and Business Type only. The two scripts for it (SE-ADDENT-EMAIL-01 and -02) were deleted on 2026-10-15 as invalid; if the field is added later they must be written again. The manual cases TC_ADDENT_EMAIL_01/02 are outdated.
- **OQ-2 What is the intended behaviour after a valid Add New Entity?** (KI-SE-005) Stay on the list and add a card, or open a scoped onboarding for that entity only? The manual case says to confirm with the BA/Product.
- **OQ-3 What should happen when the Business Name already exists?** (SE-ADDENT-DUP-01) The script accepts either a warning or acceptance by design and records what it saw. Confirm the rule so the script can assert it.
- **OQ-4 What does "Pending PSP" count?** (KI-SE-001) Confirm the rule with the BA.
- **OQ-5 Is there a supplier account with no entities?** Needed for SE-ENT-EMPTY-01 and SE-ENT-STATS-02 (entities cannot be deleted on UAT).

## Limits seen on UAT (not defects; they shape how the suite runs)

- Login is rate-limited: about 8 logins in a few minutes, then roughly 10 minutes locked ("Too many requests. Please try again in N seconds"). The helper logs in once per run and waits out a lockout.
- One active session per user: a second login ends the first. Do not run this module and another module at the same time with the same account.
- The access token lasts about 10-15 minutes (the helper refreshes the login after 8 minutes).
- Entities (and onboarding drafts) cannot be deleted, so no scenario creates one: the Add New Entity pop-up only stores a browser draft and no wizard step is saved.

## Added 2026-10-14 (UI gap review)

- KI-SE-006..015 were found by the first live-UI review; KI-SE-016..025 by the UI gap review that compared the Entity page, the Add New Entity pop-up and every wizard step with the live screens. All are captured only, none raised.
- **OQ-6** What is the earliest acceptable Date of Birth and the minimum age for a stakeholder / signatory? (KI-SE-019)
- **OQ-7** Is 0 a valid Number of Entities? (KI-SE-013)
- **OQ-8** Which characters must a person name and a bank Account Name accept? (KI-SE-016)
- **OQ-9** Must the Website Address be a real web address, and which forms are valid? (KI-SE-025)
- **OQ-10** Is a business name of digits or symbols only allowed? (KI-SE-021)
- Standing of the 95 scenarios added by the UI gap review (run 2026-10-14T13-18-01Z plus targeted re-runs): **69 pass, 26 fail, all 26 are the known defects above.**
- KI-SE-026.. were added on 2026-10-22 from the owner's run of 2026-10-21 (untagged failures that proved to be real defects, the same as on the Buyer wizard, KI-BE-001..008).
- Standing on 2026-10-22: 410 scripts run, **342 pass, 68 fail and all 68 are known defects (KI-SE-001..031)**; 19 are not executed. Two scripts no longer reproduce and were untagged: SE-WIZ-ADMIN-MAIL-04 (KI-SE-011, Admin Email length: verify and close) and SE-WIZ-SH-SHARE-05 (decimal share). SE-ADDENT-SUBMIT-02 (KI-SE-015) still fails as before.
