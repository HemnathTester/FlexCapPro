# KI-BR-014 — When the schedule request fails the pop-up shows no message

- **Severity:** High
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Create Schedule Report pop-up > Schedule Report
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, Buyer MILTON BUYERS DUBAI, found 2026-10-16
- **Related manual test case:** extra (live-UI review)
- **Automated script:** `BR-API-02-A-SCHEDULE-REQUEST-ERROR-IS-SHOWN-AND-CREATES-NOTHING.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Make `save-schedule` answer HTTP 500 (simulated locally, nothing is written).
2. Press Schedule Report.

## Expected result
An error message is shown and the report stays unscheduled.

## Actual result
Nothing is shown at all.

## Impact
The buyer believes the schedule was created and no mail ever comes.

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-BR-014-api-02-a-schedule-request-error-is-shown-and-creates-nothing.png`

![KI-BR-014](evidence/KI-BR-014-api-02-a-schedule-request-error-is-shown-and-creates-nothing.png)
