# KI-BC-001 — Empty Card number, Expiry date, CVV or Name on card: Save card does nothing visible and no message says what is missing

- **Severity:** Medium
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Geidea card form
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-22, Buyer "MILTON BUYERS DUBAI"
- **Related manual test cases:** TC-VAL-013; TC-VAL-006; TC-VAL-017; TC-VAL-002
- **Automated scripts (tagged @known-defect):** `BC-S3-VAL-CVV-01-EMPTY-CVV-REJECTED.spec.ts`, `BC-S3-VAL-EXPIRY-01-EMPTY-EXPIRY-REJECTED.spec.ts`, `BC-S3-VAL-NAME-01-EMPTY-NAME-REJECTED.spec.ts`, `BC-S3-VAL-NUMBER-01-EMPTY-CARD-NUMBER-REJECTED.spec.ts`

## Steps to reproduce
Open Proceed to Verification, leave one of the four fields empty, fill the others and press Save card (or leave the field).

## Expected result
The empty field shows a message ("Card number is required") and the form is not submitted.

## Actual result
The form is not submitted but nothing on screen names the missing field; incomplete or invalid values do show a message ("Your card number is incomplete", "Please enter name on card").

## Impact
The Buyer is left guessing why the card cannot be saved.

## What the run recorded
- BC-S3-VAL-CVV: a message tells the user what is missing
- BC-S3-VAL-EXPIRY: a message tells the user what is missing
- BC-S3-VAL-NAME: a message says the name is required
- BC-S3-VAL-NUMBER: a message tells the user what is missing

## Evidence
Screenshot taken by the run at the point of failure (BC-S3-VAL-CVV): `evidence/KI-BC-001-s3-val-cvv-01-empty-cvv-rejected.png`

![KI-BC-001](evidence/KI-BC-001-s3-val-cvv-01-empty-cvv-rejected.png)
