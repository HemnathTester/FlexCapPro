# Happy Flow Onboarding Testing — Module Plan

Reusable decisions for this module. Everything for this task stays inside `source/web/chrome/specs/Happy_Flow_Onboarding_Testing/` (owner decision 2026-11-25).

- Purpose: create **30 realistic, permanent supplier accounts** on UAT, each with a fully completed and **really submitted** onboarding (happy path only).
- Environment: UAT `https://uat.freightpay.flexcappro.com` (Register `/signup`, Login `/login`, wizard `/airlines/onBoarding`, after submit `/airlines/dashboard`).
- Script: `HF-ONBOARD-SUPPLIER.spec.ts` (one test per supplier), helper `_support/flow.ts`.
- Data: `data/suppliers.json` (built by `tools/build-data.mjs`); logos and CSVs: `generated/<NN-name>/` (built by `tools/build-assets.mjs`).
- Record of what was really created: `created-suppliers.json`; readable list: `docs/Created-Suppliers.md`.
- Result: **30 / 30 submitted** (businessId 1266–1295), all "Pending verification". HF-01 on 2026-11-25 (checked by hand by the owner), HF-02..30 on 2026-11-26 after approval.

## Run

From `source/web/chrome`:

```
HF_ONLY=1 HF_STAGE=submit RUN_ID=hf-01 npx playwright test "specs/Happy_Flow_Onboarding_Testing/HF-ONBOARD-SUPPLIER.spec.ts" --reporter=list
HF_ONLY=2-7 WORKERS=3 RUN_ID=hf-02-07 npx playwright test "specs/Happy_Flow_Onboarding_Testing/HF-ONBOARD-SUPPLIER.spec.ts" --fully-parallel --reporter=list
```

- `HF_ONLY`: supplier numbers (`5`, `2-30`). Default `1`.
- `HF_STAGE`: `login` (stop after login), `review` (stop on Review & Submit, nothing submitted), `submit` (default).
- `--fully-parallel` is needed for more than one worker (the config sets `fullyParallel: false`). 3 workers, chunks of 6, take about 5 minutes per chunk.
- **Re-running is safe**: a supplier already recorded as registered is not registered again; after login the wizard resumes at the saved step, and an existing stakeholder or bank row is not added twice.
- **Do not re-run a submitted supplier**; it would only log in again and fail on the dashboard.

## Owner decisions (2026-11-25)

1. Register → Login (no email verification in UAT) → OTP pop-up → static OTP **000000** → full wizard → real **Save and Proceed** on each step → **Submit Onboarding**. No approval step.
2. 30 suppliers, airline-themed, **not real airline names**; short name has two words (e.g. "Skyvara Air"), legal name adds LLC or FZE. All details are Dubai/UAE based and unique (email, license, TRN, VAT, IBAN, mobile, Emirates ID).
3. Password for every account: `Test123@`. Email pattern `<first>.<second>@yopmail.com`.
4. Exactly **1 stakeholder, 1 bank account, 1 signatory** per supplier. Compliance: **No** to all three questions.
5. Logo is mandatory: an original airline-style logo per supplier (never a real brand). Contact sheet: `generated/_all-logos.png`.
6. Documents (same for every supplier, kept in `documents/` only): Commercial_License_Proof.pdf, Articles_of_Association.pdf, Emirates_ID.pdf (used in every ID-copy box), BankLetter.pdf.
7. Invoice step: the owner's 30 PDF templates (`invoice-template/pdf/`), supplier N gets template N in the shared order, **never reused**. CSV: one per supplier in the 18-column format of `invoice-template/Demo_Invoicee.csv` (reference only), buyer MILTON BUYERS (PDAMB63626).
8. Create 1 supplier first, owner verifies by hand, then the other 29.

## Live behaviour found (UAT, 2026-11-25/26)

| What | Live UAT does |
|---|---|
| Register | Goes straight to Login; no email verification |
| Login rate limit | About 6 logins in 15 minutes → OTP pop-up stops opening for about 10 minutes |
| Save | `POST /auth/users/save` answers **201** (body code 200, "Onboarding request saved successfully"); final submit returns `businessId` |
| After login | Wizard first shows Business Info, then jumps to the saved step |
| Admin Email | Disabled, pre-filled with the login email |
| Signatory step | Has no ID-copy upload box |
| Invoice File step | Moves to Compliance without a save request; the stepper still marks "Invoice File" while Compliance is shown |
| Upload scan | `POST /auth/documents/scan-for-malware` is rate-limited; under 3 parallel workers about 1 in 10 suppliers lost a file ("… is required"); a single re-run resumed and fixed it (HF-14, HF-16, HF-22) |
| Bank list | Has **no "First Abu Dhabi Bank"** entry (accepted, see below) |

## Bank name vs IBAN — closed (owner decision 2026-11-26)

**Owner decision: use different banks and random IBANs; the bank does not need to be correct or match the IBAN.** The 5 suppliers below stay as submitted.

The data asked for "First Abu Dhabi" (IBAN bank code 035) for 5 suppliers. The UAT bank list has no such entry, so the script picked another bank from the list:

| Supplier | Bank submitted | IBAN |
|---|---|---|
| HF-03 Zephyra Wings LLC | AHMED AL HUSSAIN EXCHANGE EST. - DUBAI | code 035 |
| HF-09 Altaris Wings LLC | AL DAHAB EXCHANGE, DUBAI | code 035 |
| HF-15 Horizana Jet LLC | AL GERGAWI EXCHANGE LLC - DUBAI | code 035 |
| HF-21 Emberwing Cargo FZE | ARAB AFRICAN INTERNATIONAL | code 035 |
| HF-27 Bluvara Wings LLC | BANK OF BARODA | code 035 |

This is accepted. When a bank is not in the list, the script picks another one (rotating by supplier number) and saves the chosen name in `created-suppliers.json`. Across the 30 suppliers, 10 different banks are used. Every IBAN is unique.

## Rules

- UAT only. Foreground runs only. No commit and no defect raising until the owner says so.
- Never store documents or templates outside this folder.
- If a step does not behave as planned, stop and ask; never substitute data silently.
