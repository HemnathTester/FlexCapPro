# KI-AS-009 — An empty invoice list says "Showing 1 to 0 of 0"

- **Severity:** Low
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Supplier detail > Invoices
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, Buyer MILTON BUYERS DUBAI, found 2026-10-21
- **Related manual test case:** extra
- **Automated script:** `AS-DET-12-EMPTY-INVOICE-LIST-SAYS-SHOWING-0-TO-0.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Open the Invoices tab of a supplier with no invoices.

## Expected result
"Showing 0 to 0 of 0".

## Actual result
"Showing 1 to 0 of 0".

## Impact
Cosmetic, the range is impossible.

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-AS-009-det-12-empty-invoice-list-says-showing-0-to-0.png`

![KI-AS-009](evidence/KI-AS-009-det-12-empty-invoice-list-says-showing-0-to-0.png)
