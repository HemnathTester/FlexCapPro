# Supplier Entity — Locator Map (UAT)

Captured from the live UAT screens on 2026-10-13 (Supplier, entity "PRODUBAI AIRLINES - Dubai"; the account has 3 entities). Scripts read this first; re-check only when a
screen mismatch is detected at run time (RULES.md §2, §3 rule 2b). Base URL: `https://uat.freightpay.flexcappro.com`. API host: `https://uat.freightpay-middleware.flexcappro.com`.
All locators below are implemented in `source/web/chrome/specs/Supplier Entity/_support/entity.ts`. Getting signed in (Sign In, OTP, entity selection, confirm) is the same as in `Supplier-Help-Support-Elements.md`.

## Entity page — `/entity`

Reached from the sidebar item **Entity** (below Help). Under it sits a sub-item **Add Entity** (link `/entity#addEntity`).

| Element | How to find it | Notes |
|---|---|---|
| Active menu item | `aside a.nav-link.active` | exactly one, text "Entity" |
| Add Entity (top) | `button` with text "Add Entity" (top right, orange) | also the sidebar sub-item "Add Entity"; both open the same pop-up |
| Summary tiles | text labels **Total Businesses**, **Approved**, **Pending PSP**; the number is a `heading` (level 3) in the same tile | read by `readStats()` |
| Entity card | `.entity-container-new` (one per business, numbered 1, 2, 3) | |
| Card header | `.entity-header-blue` | number, entity name, badges (**BPSP SUPPLIER**, **APPROVED**). Click toggles the card |
| Card body | `.row.m-0.p-3` | only in the DOM while the card is expanded. The first card is expanded on load; others start collapsed |
| Sections (inside a card) | texts "Basic Information", "Verification Status", "Contact Information", "Stakeholders", "Connected Buyers (N)", "Bank Account Information", "Uploaded Documents" | each field is "Label :" followed by the value on the next line (`valuesOf()`) |
| Basic Information fields | Customer ID, License Number, Mobile, Location, Address, Currency, Created, Updated | License Number and Mobile are masked (`****9384`) with an eye icon to unmask |
| Verification Status | "PSP Verified :" and "KYC Verified :" with a YES / NO pill | |
| Contact Information | verifier name (link style), e-mail, "Assigned : <date>" (two verifiers on the first card) | the verifier names are here, not in Verification Status |
| Stakeholders | Name, Date of Birth, Nationality, Residency, Share Percentage, ID Type, ID Number | one stakeholder (HELVIN PETER SON, 38%) on the first card |
| Connected Buyers chips | `.buyer-btn-simple` | at most 3 chips; **SEE ALL** = `.see-all-btn-simple` (opens `/airlines/clients`); none: "No Client Details found" |
| Bank accounts | blocks numbered 1..n with bank name, "Account Name:", "Account Number:", "IBAN:", "Currency:" | the first is tagged **PRIMARY**; values masked (`AE74****5389`) |
| Uploaded Documents | pills "Label: file name" with a download icon | Business Logo, Commercial License Proof, Articles of Association, Invoice Template, Invoice CSV Template. Click = `GET /auth/business/business-docs/<id>` |

Data behind the page: `GET /auth/users/businesses?...` → `data[]` with `id`, `businessRole`, `isBpsp`, `isVerified`, `isPspVerified`, `isDraft`, `backofficeVerificationStatus`, `customerUniqueId`.
The three entities on the test account: PRODUBAI AIRLINES (id 6, approved, Customer ID empty), PRODUBAI AIRLINES with the BPSP SUPPLIER badge (approved, FCP-UAE-38), PRODUBAI AIRLINES (id 843, `KYC_PENDING`, PSP not verified, FCP-ARE-000843, AJMAN BANK, buyer JOSH BUYERS, **no badge**).

## Add New Entity pop-up

| Element | How to find it | Notes |
|---|---|---|
| Pop-up | `[role=dialog]` | title "Add New Entity"; closes with the x (`.p-dialog-header button`, last) or Esc. No Cancel button |
| Business Name | `input[formcontrolname=businessLegalName]` | placeholder "Business Name *". Error "Business Name is required" (no full stop) |
| Address | `input[formcontrolname=address]` | placeholder "Address *". Error "Address is required." |
| City | `input[formcontrolname=city]` | placeholder "City *". Error "City is required." |
| Currency | first `button.pill-btn` in the dialog | shows **AED** by default; opens `.dropdown-menu.show .dropdown-item` list. Always has a value |
| Business Type | `button.pill-btn` with text **Buyer** / **Supplier** | toggle |
| Add Entity (submit) | `button.btn-dialog-action` | disabled until the form is valid |
| Validation messages | `.text-danger, .invalid-feedback, small` inside the dialog | shown after the field is touched (click then blur, `touch()`) |
| Business Email Address | **does not exist** in the UAT pop-up | the manual cases TC_ADDENT_EMAIL_01/02 are blocked for this reason |

**What the submit does:** it does not call the server. It stores the entered values in `sessionStorage` key `newEntityDraft` (`businessLegalName`, `address`, `city`, `currency`, `businessRole`) and the app opens `/airlines/onBoarding` (the full wizard). Nothing is created until a wizard step is saved. `openWizard()` sets that key and opens the wizard directly.

## Onboarding wizard (only what the entity module touches) — `/airlines/onBoarding`

| Element | How to find it | Notes |
|---|---|---|
| Heading | "Hi Produbai Airlines!" / "Welcome to AmpliFi! Let's get started." | |
| Stepper | `.timeline-row .title`; current step `.title.current-title`; later steps carry `muted` | 11 titles: the "Business Details" group heading, then Business Info, Commercial License, Articles of Association, Stakeholder Details, Authorized Signatory Details, Bank Account Details, Account Admin, Upload Invoice Templates, Compliance, Review & Submit |
| Business Info fields | `#businessLegalNameInput`, `[formcontrolname=businessLegalName | address1 | address2 | city | country]` | Business Name, Address Line 1 and City come from the draft; Address Line 2 stays empty; Country = United Arab Emirates |
| Save and Proceed | `getByRole('button', { name: /Save and Proceed/ })` | **never clicked by the entity scripts** (it would create the entity) |

The remaining wizard fields (licence number, TRN, ZIP, mobile, logo, VAT, website, years in business, volumes and so on) belong to the business-onboarding module and are mapped there.

## Added by the live-UI gap review (2026-10-14)

### Entity page — more elements

| Element | How to find it | Notes |
|---|---|---|
| Page header | text "Entity" (breadcrumb) at the top, right side: **Add Entity** button and the currency button `AED(درهم)` | the currency button opens no list of other currencies; the browser tab title is "FlexCapPro" |
| Sidebar bottom | **Change Entity** (opens the Entity Selection pop-up: region tabs, entity rows with role badge and status, its own **Add New Entity** button) and the signed-in entity name | |
| Masked values | `.sensitive-value` + an eye icon next to each; the eye calls `POST /auth/secure/reveal` | license number, mobile, date of birth, ID number, bank account number, IBAN, account name |
| Buyer chip | `button.buyer-btn-simple` (type submit) | clicking it does nothing visible (stays on `/entity`) |
| Entity data | `GET /auth/users/businesses?...` returns for each business: `businessLegalName`, `businessParentName`, `stakeholders[]`, `businessBankMappings[]`, `businessDocumentMappings[]`, `businessAdmins[]`, `isPspVerified`, `isApproved`, `backofficeVerificationStatus` | `mutateBusinesses()` (in `_support/entity.ts`) lets the real answer through and changes it locally for the long-name, many-entities, empty-sections and script-in-name scenarios |
| Expired session | the list request answering 401 | the app should go to `/login` |

### Add New Entity pop-up — more facts

- Labels (all with *): Business Name *, Address *, City *, Currency *, Business Type *. The three text boxes have `maxlength 100`.
- Business Type pills `button.pill-btn` get the class `active` when chosen; none is active when the pop-up opens. Currency list (`.dropdown-menu.show .dropdown-item`) has only **AED**.
- Dialog: `role=dialog`, `aria-modal=true`. Enter in a box does not submit (only the Add Entity button does). Spaces at the start of a box are dropped; whitespace-only values are accepted (KI-SE-009).

### Onboarding wizard — every step (page `/airlines/onBoarding`, captured 2026-10-14)

Common: Save and Proceed = `getByRole('button', { name: /Save and Proceed/ })`. Messages under a box: `.text-danger` in the same `col-*` (helper `errorText(page, formcontrolname)`). A failed save opens a message box `.swal2-popup` with the server text and one button (OK); a lost connection opens the box with an OK button and no text (KI-SE-020); a 401 shows "Unauthorized" and goes to `/login`. The save is `POST /auth/users/save`; the virus scan is `POST /auth/documents/scan-for-malware`. The wizard helper answers both locally.

| Step (stepper title) | Fields (`formcontrolname`, placeholder, limit) |
|---|---|
| Business Info | businessLegalName `Business Name *` 100, commercialLicenseNumber `Commercial License Number *` 30, businessTrn `Tax Registration Number (TRN) *` 30, address1 `Address Line 1 *` 150, address2 `Address Line 2` (optional) 150, city `City *` 100 (letters only), zipCode `ZIP Code / Area Code *` 10, country `Country *` (read-only), mcc (country code list, +971 default, 13 codes), mobileNumber `Mobile Number *` 9, vatRegistrationNumber `VAT Registration Number *` 50, websiteAddress `Website Address *` 100, establishmentType (list, 11 types), yearsInBusiness `Years in Business *` 10, natureOfBusiness `Nature of Business *` 100, five volume boxes (annualProjectedVolume, expectedMonthlyTransVolume, averageTransVolume, maxDailyVolume, highestSingleTransactionValue, each 20 digits, each with a `volumeCurrency` list showing AED), numberOfOutlets `Number of Entities *` 10, numberOfEmployees `Number of Employees *` 10, Business Logo (`#businessLogoInput`, JPG/JPEG/PNG) |
| Commercial License | one upload (PDF, DOC, DOCX, JPG, JPEG, PNG) |
| Articles of Association | one upload (same formats) |
| Stakeholder Details | name 50, dateOfBirth (date picker, max = today, no minimum), nationality, residency, sharePercentage, idType (Passport / Emirates ID), idNumber 15, ID Copy (`#idCopyInput`, PDF/JPG/JPEG/PNG), **ADD STAKEHOLDER**, table `table.stakeholder-custom-table` |
| Authorized Signatory Details | name 50, designation 50, email, dateOfBirth, nationality, residency, idType, idNumber 15 |
| Bank Account Details | bankIdentifierNumber `IBAN *` 25 (upper-cased, spaces removed), accountNumber 40 (digits only), accountName 50 (letters and spaces only), ng-select bankName (searchable), bicCode `Swift/BIC Code` (read-only, filled from the bank), accountCurrency, settlementCurrency (AED only), bankBranch 100, bankEmirate 50, Bank Letter (PDF, DOC, DOCX), **Add Account**, rows with edit (pencil), delete (trash) and a primary radio |
| Account Admin Details | adminName 50, adminMcc list, adminContactNumber 9, adminEmailAddress, adminCivilId (type number, exactly 15 digits), Emirates ID Copy (`#file-adminDoc`) |
| Upload Invoice Templates | `#invoiceTemplate` (PDF only), `#invoiceCsvTemplate` (CSV only); both mandatory ("Invoice Template (PDF) is required." / "(CSV)") |
| Compliance | radios `pepDeclaration`, `sanctionA`, `sanctionB` (Yes opens "Application Will Be Rejected") |
| Review & Submit | summary with edit links, download buttons, Terms & Conditions tick box, **Submit Onboarding** (never clicked) |

### Upload boxes (all file fields share this shape)

`.file-upload-wrapper` holds the hidden `input[type=file]` (its `accept` lists the formats), a placeholder `span.file-placeholder` with the label and "(Max size: 1 MB. Allowed formats: ...)" while empty, and once a file is attached `has-file`, the file name in `a` and a clear icon `i.bi-x-circle` (the logo box keeps the name in the title of `#businessLogoInput` and its clear icon is `i[title="Clear selected file"]`). The format is checked in the browser ("Only PDF, DOC, DOCX, JPG, JPEG, PNG files are allowed."; CSV slot: "Invalid file type. Only CSV allowed."); size and malware come from the scan. Helpers: `SLOTS`, `slotName()`, `slotClear()` in `_support/wizard.ts`.
