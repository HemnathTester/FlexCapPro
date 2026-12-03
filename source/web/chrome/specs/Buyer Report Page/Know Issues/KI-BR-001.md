# KI-BR-001 — The Credit Note column of a saved report has the heading "Null" and empty cells

- **Severity:** Medium
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Saved Reports > report card preview
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, Buyer MILTON BUYERS DUBAI, found 2026-10-16
- **Related manual test case:** TC_SAVEDLIST_03
- **Automated script:** `BR-LIST-03-REPORT-CARD-MATCHES-THE-SAVED-CONFIGURATION.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Open Reports > Invoice Master and take Email and Currency out with Add or Remove Column.
2. Save Report with a name and open Saved Reports.
3. Expand the new card and read the column headings.

## Expected result
Every kept column has its proper heading and values (17 columns), with the same names as the Invoice Master.

## Actual result
The save request sends the Credit Note column with a null key (`POST /auth/report/save`), so the preview shows a heading "Null" with empty cells. Some other headings also differ from the Invoice Master (Paidamount / Pendingamount instead of Settled Amount / Due Amount; spaces removed from the others).

## Impact
A buyer sees a column called "Null" in every saved report and loses the Credit Note figures.

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-BR-001-list-03-report-card-matches-the-saved-configuration.png`

![KI-BR-001](evidence/KI-BR-001-list-03-report-card-matches-the-saved-configuration.png)
