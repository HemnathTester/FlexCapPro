# KI-BP-010 — The page-size box changes the label but not the number of rows drawn

- **Severity:** Medium
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Payables > page size
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-22, Buyer "MILTON BUYERS DUBAI" (1202 invoices)
- **Related manual test cases:** TC_PAY_018, extra (Beyond Threshold view)
- **Automated scripts (tagged @known-defect):** `BP-S11-SIZE-020-PAGE-SIZE-20-SHOWS-THAT-MANY-ROWS.spec.ts`, `BP-S11-SIZE-050-PAGE-SIZE-50-SHOWS-THAT-MANY-ROWS.spec.ts`, `BP-S11-SIZE-100-PAGE-SIZE-100-SHOWS-THAT-MANY-ROWS.spec.ts`, `BP-S19-BEY-09-BEYOND-THRESHOLD-CHOOSING-20-ROWS-PER-PAGE-SHOWS-SHOWING-1-TO-20-AND-REA.spec.ts`

## Steps to reproduce
Choose 20, 50 or 100 rows per page.

## Expected result
That many rows are drawn.

## Actual result
The label says "Showing 1 to 20/50/100 of 1203" but 10 rows stay on screen (same as KI-BD-010).

## Impact
The Buyer can never see more than ten invoices at a time.

## What the run recorded
- BP-S11-SIZE-020: the grid draws 20 rows | the grid draws 20 rows
- BP-S11-SIZE-050: the grid draws 50 rows | the grid draws 50 rows
- BP-S11-SIZE-100: the grid draws 100 rows | the grid draws 100 rows
- BP-S19-BEY-09: the grid draws 20 rows | the grid draws 20 rows

## Evidence
Screenshot taken by the run at the point of failure (BP-S11-SIZE-020): `evidence/KI-BP-010-s11-size-020-page-size-20-shows-that-many-rows.png`

![KI-BP-010](evidence/KI-BP-010-s11-size-020-page-size-20-shows-that-many-rows.png)
