# KI-AS-008 — Filtering the invoice grid does not update "Showing ... of N"

- **Severity:** Low
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Supplier detail > Invoices
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, Buyer MILTON BUYERS DUBAI, found 2026-10-21
- **Related manual test case:** extra
- **Automated script:** `AS-DET-10-FILTER-UPDATES-THE-SHOWING-TOTAL.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Open the Invoices tab of PRODUBAI AIRLINES.
2. Type one invoice number in the filter box.

## Expected result
One row and "of 1".

## Actual result
One row is shown but the label still reads "Showing 1 to 10 of 1201".

## Impact
The count contradicts the grid.

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-AS-008-det-10-filter-updates-the-showing-total.png`

![KI-AS-008](evidence/KI-AS-008-det-10-filter-updates-the-showing-total.png)
