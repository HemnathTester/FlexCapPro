# KI-SE-027 — Invalid or empty values in Business Info, IDs and bank boxes show no message under the box

- **Severity:** Medium
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Onboarding wizard > Business Info / Signatory / Stakeholder / Bank
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, confirmed 2026-10-22, Supplier "PRODUBAI AIRLINES - Dubai"
- **Automated scripts (tagged @known-defect):** `SE-WIZ-AS-IDNUM-03-INVALID-ID-NUMBER-REJECTED.spec.ts`, `SE-WIZ-BANK-ACCNUM-03-INVALID-ACCOUNT-NUMBER-REJECTED.spec.ts`, `SE-WIZ-BANK-IBAN-03-INVALID-IBAN-REJECTED.spec.ts`, `SE-WIZ-BIZ-NAME-02-EMPTY-BUSINESS-NAME-REJECTED.spec.ts`, `SE-WIZ-BIZ-TRADE-03-INVALID-COMMERCIAL-LICENSE-NUMBER-REJECTED.spec.ts`, `SE-WIZ-BIZ-TRN-03-INVALID-TRN-REJECTED.spec.ts`, `SE-WIZ-BIZ-VAT-03-INVALID-VAT-REGISTRATION-NUMBER-REJECTED.spec.ts`, `SE-WIZ-BIZ-ZIP-03-INVALID-ZIP-CODE-REJECTED.spec.ts`, `SE-WIZ-SH-IDNUM-03-INVALID-ID-NUMBER-REJECTED.spec.ts`

## Steps to reproduce
Enter an empty Business Name, RE@#$123 (licence), REH939 (TRN), AB!! (ZIP), VAT##123, an ID such as 12@#$ / 784-abc-###, a bank account 12ab@# or the IBAN AE12 and press Save and Proceed / Add.

## Expected result
An inline message names the problem and the step is not completed.

## Actual result
The step is refused or ignored without a message under the box.

## Impact
The Supplier is left guessing why the step does not go on. Same defect as KI-BE-002 / KI-BE-004 on the Buyer wizard.

## What the run recorded
- SE-WIZ-AS-IDNUM: a message for 784-abc-###
- SE-WIZ-BANK-ACCNUM: a message for 12ab@#
- SE-WIZ-BANK-IBAN: a message for AE12
- SE-WIZ-BIZ-NAME: inline "required" message
- SE-WIZ-BIZ-TRADE: a message for RE@#$123
- SE-WIZ-BIZ-TRN: a message for REH939
- SE-WIZ-BIZ-VAT: a message for VAT##123
- SE-WIZ-BIZ-ZIP: a message for AB!!
- SE-WIZ-SH-IDNUM: a message for 12@#$

## Evidence
Screenshot taken by the run at the point of failure (SE-WIZ-AS-IDNUM): `evidence/KI-SE-027-wiz-as-idnum-03-invalid-id-number-rejected.png`

![KI-SE-027](evidence/KI-SE-027-wiz-as-idnum-03-invalid-id-number-rejected.png)
