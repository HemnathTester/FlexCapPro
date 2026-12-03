# KI-BP-008 — The CVV box shows the digits in clear while they are typed

- **Severity:** Medium
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Pay by link and Add Card > Geidea card form
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-22, Buyer "MILTON BUYERS DUBAI" (1202 invoices)
- **Related manual test cases:** TC_PAY_044
- **Automated scripts (tagged @known-defect):** `BP-S8-PAY-11-CVV-IS-MASKED-AND-LIMITED-TO-DIGITS.spec.ts`

## Steps to reproduce
Type 123 into the CVV box of the card form.

## Expected result
The CVV is masked as it is typed (the manual TC_PAY_044 asks for it).

## Actual result
The box is a plain tel input with no masking: 123 is shown. It also appears on the Add Card form (KI-BC-007).

## Impact
A CVV can be read over the shoulder or from a screenshot.

## What the run recorded
- BP-S8-PAY-11: what is typed in the CVV box is hidden | expect(received).toBe(expected) // Object.is equality

## Evidence
Screenshot taken by the run at the point of failure (BP-S8-PAY-11): `evidence/KI-BP-008-s8-pay-11-cvv-is-masked-and-limited-to-digits.png`

![KI-BP-008](evidence/KI-BP-008-s8-pay-11-cvv-is-masked-and-limited-to-digits.png)
