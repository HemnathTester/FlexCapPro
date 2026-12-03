# KI-BR-004 — A schedule with no Schedule Time is accepted and runs at 00:00 with no message

- **Severity:** High
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Create Schedule Report pop-up > Schedule Time
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, Buyer MILTON BUYERS DUBAI, found 2026-10-16
- **Related manual test case:** TC_SCHED_TIME_02, TC_BR_03
- **Automated script:** `BR-TIME-02-AN-UNSET-SCHEDULE-TIME-IS-REFUSED.spec.ts`, `BR-RULE-03-EVERY-MANDATORY-SCHEDULE-FIELD-IS-ENFORCED.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Open the Schedule icon of a saved report.
2. Leave the Schedule Time box empty, fill the Report Name and press Schedule Report.

## Expected result
A "Schedule Time is required" message and no schedule is created (the Report Name already behaves like this).

## Actual result
The schedule is created with 00:00 and no message is shown.

## Impact
A buyer who forgets the time gets the report e-mailed at midnight UTC without knowing it. Mandatory-field rule BR-03 of the manual suite is only partly enforced.

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-BR-004-time-02-an-unset-schedule-time-is-refused.png`

![KI-BR-004](evidence/KI-BR-004-time-02-an-unset-schedule-time-is-refused.png)
