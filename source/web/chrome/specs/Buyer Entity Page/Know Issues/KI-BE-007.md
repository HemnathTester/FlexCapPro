# KI-BE-007 — Payment file: clearing the file does not make the field required again

- **Severity:** Low
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Onboarding wizard > Payment file
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-22, Buyer "MILTON BUYERS DUBAI" (one entity)
- **Automated scripts (tagged @known-defect):** `BE-WIZ-PAY-U08-PAYMENT-FILE-TEMPLATE-CLEAR-FILE-REMOVES-IT-AND-REQUIRES-AGAIN.spec.ts`

## Steps to reproduce
Attach the CSV, clear it with the x, then Save and Proceed.

## Expected result
A "required" message appears and the step stays.

## Actual result
The step has no required message (the Payment file step is optional with "Skip & Continue"), so the manual rule "mandatory again" cannot be met.

## Impact
Confirm with the BA whether the Payment file is mandatory; if optional, the manual case is obsolete.

## What the run recorded
- BE-WIZ-PAY-U08-PAYMENT-FILE-TEMPLATE-CLEAR-FILE-REMOVES-IT-AND-REQUIRES-AGAIN: a "required" message shows

## Evidence
Screenshot taken by the run at the point of failure (BE-WIZ-PAY-U08-PAYMENT-FILE-TEMPLATE-CLEAR-FILE-REMOVES-IT-AND-REQUIRES-AGAIN): `evidence/KI-BE-007-wiz-pay-u08-payment-file-template-clear-file-removes-it-a.png`

![KI-BE-007](evidence/KI-BE-007-wiz-pay-u08-payment-file-template-clear-file-removes-it-a.png)
