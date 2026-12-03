# KI-BR-016 — Saving before the table has loaded stores a report with no columns (blank preview)

- **Severity:** Medium
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Invoice Master > Save Report
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, Buyer MILTON BUYERS DUBAI, found 2026-10-16
- **Related manual test case:** extra (live-UI review)
- **Automated script:** `BR-SAVE-05-SAVING-WHILE-THE-TABLE-IS-STILL-LOADING-IS-HANDLED.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Slow the table data (simulated locally).
2. Open Reports and press Save Report straight away with a name.
3. Open the saved report in Saved Reports.

## Expected result
Save is blocked until the table has loaded, or the report is saved with all columns.

## Actual result
The report is saved with an empty column list; its preview is 1,201 blank rows with no headings.

## Impact
A report saved on a slow connection is unusable and has to be deleted.

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-BR-016-save-05-saving-while-the-table-is-still-loading-is-handled.png`

![KI-BR-016](evidence/KI-BR-016-save-05-saving-while-the-table-is-still-loading-is-handled.png)
