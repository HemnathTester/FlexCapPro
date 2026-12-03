# KI-BR-010 — Choosing 20, 50 or 100 per page changes the label but the table keeps 10 rows

- **Severity:** High
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Invoice Master > paging
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, Buyer MILTON BUYERS DUBAI, found 2026-10-17
- **Related manual test case:** extra (live-UI review 2026-10-17)
- **Automated script:** `BR-IM-18-CHOOSING-A-PAGE-SIZE-SHOWS-THAT-MANY-ROWS.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Open Reports > Invoice Master.
2. Choose 100 in the page-size box and wait 5 seconds.
3. Count the rows.

## Expected result
100 rows are shown (20 and 50 likewise).

## Actual result
The label reads "Showing 1 to 100 of 1201" but the table still has 10 rows.

## Impact
The user is told 100 invoices are shown but sees 10; invoices 11 to 100 can only be reached by paging, and the label is wrong.

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-BR-010-im-18-choosing-a-page-size-shows-that-many-rows.png`

![KI-BR-010](evidence/KI-BR-010-im-18-choosing-a-page-size-shows-that-many-rows.png)
