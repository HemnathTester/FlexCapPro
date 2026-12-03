# KI-BP-016 — The partial amount of Make Payment accepts three decimals (5.555)

- **Severity:** Low
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Payables > Make Payment > Select Amount to Pay
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-22, Buyer "MILTON BUYERS DUBAI" (1202 invoices)
- **Related manual test cases:** extra
- **Automated scripts (tagged @known-defect):** `BP-S14-PARTIAL-03-A-PARTIAL-AMOUNT-WITH-THREE-DECIMALS-5-555-IS-REFUSED-BECAUSE-AN-AMOUN.spec.ts`

## Steps to reproduce
Make Payment > Proceed > Partial Amount, type 5.555 and a reason of 15 characters or more.

## Expected result
An amount with more than two decimals is refused (Make Payment stays disabled), like 10.5, 0, a negative and more than the due amount are.

## Actual result
Make Payment is enabled for 5.555 (and a payment of 5.555 AED would be sent); 0.01 is refused.

## Impact
Amounts with fractions of a fils reach the payment service.

## What the run recorded
- BP-S14-PARTIAL-03: amount 5.555 | expect(locator).toBeDisabled() failed

## Evidence
Screenshot taken by the run at the point of failure (BP-S14-PARTIAL-03): `evidence/KI-BP-016-s14-partial-03-a-partial-amount-with-three-decimals-5-555.png`

![KI-BP-016](evidence/KI-BP-016-s14-partial-03-a-partial-amount-with-three-decimals-5-555.png)
