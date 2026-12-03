# KI-BC-007 — The CVV box shows the digits in clear while they are typed

- **Severity:** Medium
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Geidea card form
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-22, Buyer "MILTON BUYERS DUBAI"
- **Related manual test cases:** extra (manual TC_PAY_044 asks for the same on the payment form)
- **Automated scripts (tagged @known-defect):** `BC-S3-FORM-07-CVV-IS-HIDDEN-WHILE-IT-IS-TYPED.spec.ts`

## Steps to reproduce
Type 123 into the CVV box of the card form.

## Expected result
The CVV is masked as it is typed.

## Actual result
The box is a plain tel input with no masking: 123 is shown in clear. The payment page (Buyer Payable Page, KI-BP-008) uses the same form.

## Impact
A CVV can be read over the shoulder or from a screenshot.

## What the run recorded
- BC-S3-FORM-07: what is typed in the CVV box is hidden

## Evidence
Screenshot taken by the run at the point of failure (BC-S3-FORM-07): `evidence/KI-BC-007-s3-form-07-cvv-is-hidden-while-it-is-typed.png`

![KI-BC-007](evidence/KI-BC-007-s3-form-07-cvv-is-hidden-while-it-is-typed.png)
