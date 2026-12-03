# KI-BR-011 — The pop-up does not say which timezone the Schedule Time uses (the server uses UTC)

- **Severity:** High
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Create Schedule Report pop-up > Schedule Time
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, Buyer MILTON BUYERS DUBAI, found 2026-10-16
- **Related manual test case:** TC_SCHED_TIME_04
- **Automated script:** `BR-TIME-04-SCHEDULE-TIME-STATES-ITS-TIMEZONE.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Schedule a report for 10:10 and wait for its e-mail (done once with a real e-mail).
2. Read the generated time of the attachment and compare with the local clock.

## Expected result
The pop-up names the timezone, or the time is read in the buyer's own timezone.

## Actual result
A report set for 10:10 was generated at 10:10 UTC, which is 15:40 India time. The pop-up says nothing about the timezone.

## Impact
Buyers outside UTC receive the report hours away from the time they chose.

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-BR-011-time-04-schedule-time-states-its-timezone.png`

![KI-BR-011](evidence/KI-BR-011-time-04-schedule-time-states-its-timezone.png)
