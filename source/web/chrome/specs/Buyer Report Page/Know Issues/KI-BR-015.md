# KI-BR-015 — When the report list cannot be loaded the panels look empty instead of showing an error

- **Severity:** High
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Saved Reports > list
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, Buyer MILTON BUYERS DUBAI, found 2026-10-16
- **Related manual test case:** extra (live-UI review)
- **Automated script:** `BR-API-01-A-FAILING-REPORT-LIST-SHOWS-AN-ERROR-NOT-AN-EMPTY-LIST.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Make `GET /auth/report/all-by-me/` answer HTTP 500 (simulated locally).
2. Open Saved Reports.

## Expected result
An error message.

## Actual result
Both panels look empty, as if the buyer had no reports.

## Impact
A buyer may think their saved reports and schedules are gone. Same pattern as KI-SE-006 on the Entity page.

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-BR-015-api-01-a-failing-report-list-shows-an-error-not-an-empty-lis.png`

![KI-BR-015](evidence/KI-BR-015-api-01-a-failing-report-list-shows-an-error-not-an-empty-lis.png)
