# KI-BR-008 — The Scheduled card shows the saved report name, not the Report Name typed in the schedule

- **Severity:** Low
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Saved Reports > Scheduled Reports panel
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, Buyer MILTON BUYERS DUBAI, found 2026-10-16
- **Related manual test case:** TC_SCHED_NAME_06
- **Automated script:** `BR-NAME-06-THE-REPORT-NAME-SHOWS-IN-THE-SCHEDULED-LIST.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Schedule a saved report and type a different Report Name in the pop-up.
2. Open the Scheduled Reports panel and read the card title.

## Expected result
Per the manual case the Report Name typed in the schedule is shown.

## Actual result
The card shows the saved report name; the typed Report Name is not shown anywhere on the page.

## Impact
**OQ-BR-4:** it may be intended (the typed name is only the e-mail heading). Confirm with the BA.

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-BR-008-name-06-the-report-name-shows-in-the-scheduled-list.png`

![KI-BR-008](evidence/KI-BR-008-name-06-the-report-name-shows-in-the-scheduled-list.png)
