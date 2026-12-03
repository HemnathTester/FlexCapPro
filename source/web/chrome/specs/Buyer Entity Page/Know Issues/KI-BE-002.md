# KI-BE-002 — Business Info: empty or blank required fields and invalid values show no inline message

- **Severity:** Medium
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Onboarding wizard > Business Info
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-22, Buyer "MILTON BUYERS DUBAI" (one entity)
- **Automated scripts (tagged @known-defect):** `BE-WIZ-BIZ-ADDR1-05-WHITESPACE-ONLY-ADDRESS-LINE-1-REJECTED.spec.ts`, `BE-WIZ-BIZ-NAME-02-EMPTY-BUSINESS-NAME-REJECTED.spec.ts`, `BE-WIZ-BIZ-NAME-05-WHITESPACE-ONLY-BUSINESS-NAME-REJECTED.spec.ts`, `BE-WIZ-BIZ-TRADE-03-INVALID-COMMERCIAL-LICENSE-NUMBER-REJECTED.spec.ts`, `BE-WIZ-BIZ-TRN-03-INVALID-TRN-REJECTED.spec.ts`, `BE-WIZ-BIZ-ZIP-03-INVALID-ZIP-CODE-REJECTED.spec.ts`, `BE-WIZ-COMP-02-INCOMPLETE-DECLARATIONS-BLOCKED.spec.ts`

## Steps to reproduce
Leave Business Name empty, type spaces only, or enter RE@#$123 (licence), REH939 (TRN), AB!! (ZIP), then Save and Proceed.

## Expected result
An inline message names the problem (for example "Business Name is required") and the step is not completed.

## Actual result
The step is refused or ignored without an inline message next to the field (the only feedback is the generic pop-up, or none).

## Impact
COMP-02 (incomplete declarations) belongs here too: no message says what is missing.

## What the run recorded
- BE-WIZ-BIZ-ADDR1-05-WHITESPACE-ONLY-ADDRESS-LINE-1-REJECTED: a "required" message for spaces only
- BE-WIZ-BIZ-NAME-02-EMPTY-BUSINESS-NAME-REJECTED: inline "required" message
- BE-WIZ-BIZ-NAME-05-WHITESPACE-ONLY-BUSINESS-NAME-REJECTED: a "required" message for spaces only
- BE-WIZ-BIZ-TRADE-03-INVALID-COMMERCIAL-LICENSE-NUMBER-REJECTED: a message for RE@#$123
- BE-WIZ-BIZ-TRN-03-INVALID-TRN-REJECTED: a message for REH939
- BE-WIZ-BIZ-ZIP-03-INVALID-ZIP-CODE-REJECTED: a message for AB!!
- BE-WIZ-COMP-02-INCOMPLETE-DECLARATIONS-BLOCKED: a message says what is missing

## Evidence
Screenshot taken by the run at the point of failure (BE-WIZ-BIZ-ADDR1-05-WHITESPACE-ONLY-ADDRESS-LINE-1-REJECTED): `evidence/KI-BE-002-wiz-biz-addr1-05-whitespace-only-address-line-1-rejected.png`

![KI-BE-002](evidence/KI-BE-002-wiz-biz-addr1-05-whitespace-only-address-line-1-rejected.png)
