# KI-BP-007 — Empty Card number, Expiry, CVV or Name on the Pay form: the Pay button does nothing and no message says what is missing

- **Severity:** Medium
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Pay by link > Geidea card form
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-22, Buyer "MILTON BUYERS DUBAI" (1202 invoices)
- **Related manual test cases:** TC_PAY_040, TC_PAY_042, TC_PAY_044, TC_PAY_045
- **Automated scripts (tagged @known-defect):** `BP-S8-PAY-05-EMPTY-CARD-NUMBER-IS-NOT-SUBMITTED.spec.ts`, `BP-S8-PAY-06-EMPTY-EXPIRY-IS-NOT-SUBMITTED.spec.ts`, `BP-S8-PAY-07-EMPTY-CVV-IS-NOT-SUBMITTED.spec.ts`, `BP-S8-PAY-08-EMPTY-NAME-ON-CARD-IS-NOT-SUBMITTED.spec.ts`

## Steps to reproduce
Open the pay link of a Pending invoice, leave one card field empty, fill the others and press Pay.

## Expected result
The empty field shows a message and the form is not submitted.

## Actual result
The form is not submitted but nothing names the missing field (incomplete numbers and bad names do get a message).

## Impact
Same defect as KI-BC-001 on the Add Card form: both use the same Geidea form.

## What the run recorded
- BP-S8-PAY-05: a message tells the Buyer what is missing | expect(received).not.toBe(expected) // Object.is equality
- BP-S8-PAY-06: a message tells the Buyer what is missing | expect(received).not.toBe(expected) // Object.is equality
- BP-S8-PAY-07: a message tells the Buyer what is missing | expect(received).not.toBe(expected) // Object.is equality
- BP-S8-PAY-08: a message tells the Buyer what is missing | expect(received).not.toBe(expected) // Object.is equality

## Evidence
Screenshot taken by the run at the point of failure (BP-S8-PAY-05): `evidence/KI-BP-007-s8-pay-05-empty-card-number-is-not-submitted.png`

![KI-BP-007](evidence/KI-BP-007-s8-pay-05-empty-card-number-is-not-submitted.png)
