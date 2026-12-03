# Happy Flow Onboarding Testing — Test Cases

Module: **Happy_Flow_Onboarding_Testing** (supplier self-registration and full onboarding, happy path, real submit).
Scope: Register → Login with static OTP → 10-step onboarding wizard → Submit Onboarding. Run once per supplier in `data/suppliers.json` (30 suppliers).
Script: `source/web/chrome/specs/Happy_Flow_Onboarding_Testing/HF-ONBOARD-SUPPLIER.spec.ts` (each case below is a `test.step` inside it).
Evidence per supplier: `generated/<NN-name>/evidence/` (a screenshot of each step, a form dump of each step, `resume.txt`, `review.txt`, `after-submit.txt`).

Result (2026-11-26): **30 / 30 suppliers passed every case.** Listed in `Created-Suppliers.md`.

### TC-HF-01 — Register a new supplier account
- Priority: High · Type: Positive
- Preconditions: Email not yet registered.
- Test Data: legal name, email, mobile, password `Test123@` from `data/suppliers.json`.
- Steps: 1. Open `/signup`. 2. Fill business name, email, mobile, password and confirm password. 3. Submit.
- Expected Result: Account is created (`POST /auth/users` succeeds) and the user lands on Login; no email verification asked.
- Notes: Skipped on a re-run when `created-suppliers.json` already records the supplier as registered.

### TC-HF-02 — Log in with the static UAT OTP
- Priority: High · Type: Positive
- Steps: 1. Open `/login`, enter email and `Test123@`. 2. In the OTP pop-up enter `000000`. 3. Verify.
- Expected Result: Goes to `/airlines/onBoarding` with the wizard stepper shown.
- Notes: About 6 logins in 15 minutes lock the OTP pop-up for about 10 minutes. Each supplier logs in once.

### TC-HF-03 — Business Info
- Priority: High · Type: Positive
- Test Data: license no., TRN, VAT no., Dubai address, mobile, website, volumes, establishment type (LLC/FZE), logo PNG.
- Steps: Fill every field, upload the logo, Save and Proceed.
- Expected Result: Save answers 2xx; next step is Commercial License.

### TC-HF-04 — Commercial License and Articles of Association
- Priority: High · Type: Positive
- Test Data: `documents/Commercial_License_Proof.pdf`, `documents/Articles_of_Association.pdf`.
- Steps: Upload each file on its step (the malware scan must answer 2xx), Save and Proceed.
- Expected Result: Each save answers 2xx and the wizard moves on.

### TC-HF-05 — Stakeholders (exactly one)
- Priority: High · Type: Positive
- Test Data: name, nationality, 100 % share, ID type Passport, passport no., DOB; ID copy `documents/Emirates_ID.pdf`.
- Steps: Fill, upload the ID copy, ADD STAKEHOLDER, Save and Proceed.
- Expected Result: One row in the table; save 2xx. A resumed run does not add a second row.

### TC-HF-06 — Authorized Signatory (exactly one)
- Priority: High · Type: Positive
- Test Data: name, designation, ID type Emirates ID (15 digits, Luhn-valid, starts 784), contact.
- Steps: Fill, Save and Proceed.
- Expected Result: Save 2xx.
- Notes: Live: the step has no ID-copy upload box.

### TC-HF-07 — Account Admin Details
- Priority: High · Type: Positive
- Test Data: admin name, mobile, ID copy `documents/Emirates_ID.pdf`.
- Steps: Fill, upload, Save and Proceed.
- Expected Result: Save 2xx. Admin Email is locked to the login email.

### TC-HF-08 — Bank Accounts (exactly one)
- Priority: High · Type: Positive
- Test Data: bank (matched by name in the list), mod-97-valid UAE IBAN, account no., account name, branch, emirate, AED/AED, `documents/BankLetter.pdf`.
- Steps: Fill, choose the bank, upload the letter, Add Account, Save and Proceed.
- Expected Result: One row; save 2xx. The bank only needs to be in the list; it does not have to match the IBAN (owner decision 2026-11-26).
- Notes: The UAT list has no "First Abu Dhabi Bank", so 5 suppliers (HF-03, 09, 15, 21, 27) got another bank from the list. This is accepted.

### TC-HF-09 — Invoice File
- Priority: High · Type: Positive
- Test Data: owner template PDF N (`invoice-template/pdf/`, unique per supplier); supplier CSV `generated/<NN>/invoice-template.csv` (18 columns, buyer MILTON BUYERS).
- Steps: Upload both, Save and Proceed.
- Expected Result: Compliance step is shown.
- Notes: Live: no save request is sent here, and the stepper still marks "Invoice File".

### TC-HF-10 — Compliance
- Priority: High · Type: Positive
- Steps: Answer **No** to PEP declaration, sanctioned-country dealings and sanctioned-country ownership. Save and Proceed.
- Expected Result: Save 2xx; Review & Submit is shown.

### TC-HF-11 — Review & Submit
- Priority: High · Type: Positive
- Steps: 1. Check the review page (logo, documents, stakeholder, signatory, bank, admin, invoice PDF name, compliance answers). 2. Tick the terms checkbox. 3. Submit Onboarding.
- Expected Result: `POST /auth/users/save` answers 201 with "Onboarding request saved successfully" and a `businessId`; the dashboard shows "Activation Status: Pending… Pending verification".
- Notes: All 30: HTTP 201, businessId 1266–1295, each review page lists its own template PDF (30 different), one bank row and one stakeholder each.

### TC-HF-12 — Resume after an interrupted run
- Priority: Medium · Type: Edge
- Steps: Run a supplier that stopped mid-wizard again.
- Expected Result: Registration is skipped, login lands on the saved step, no duplicate stakeholder or bank row, and the run finishes with a submit.
- Notes: Used for HF-14, HF-16 and HF-22 after a transient "file is required" under parallel load; all three were submitted.
