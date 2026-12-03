# KI-BD-009 — The Payables page-size choice changes the label but the grid keeps showing 10 rows

- **Severity:** Medium
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Payables > page size
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-21/22, Buyer "MILTON BUYERS DUBAI"
- **Related manual test cases:** TC_PAY_PAGINATION_01
- **Automated scripts (tagged @known-defect):** `BD-PAY-08-PAGINATION-AND-PAGE-SIZE-WORK.spec.ts`

## Steps to reproduce
Choose 20, 50 or 100 in the page-size box.

## Expected result
The grid shows that many rows.

## Actual result
The label reads "Showing 1 to 50 of 1202" but 10 rows are drawn.

## Impact
The Buyer cannot see more than 10 invoices at a time.

## What the run recorded
- BD-PAY-08: 50 rows are drawn | 50 rows are drawn

## Evidence
Screenshot taken by the run at the point of failure (BD-PAY-08): `evidence/KI-BD-009-pay-08-pagination-and-page-size-work.png`

![KI-BD-009](evidence/KI-BD-009-pay-08-pagination-and-page-size-work.png)
