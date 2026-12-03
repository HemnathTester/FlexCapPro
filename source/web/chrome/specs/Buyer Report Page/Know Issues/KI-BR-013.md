# KI-BR-013 — Unschedule (single and bulk) runs at once without asking for confirmation

- **Severity:** Medium
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Saved Reports > Unschedule
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, Buyer MILTON BUYERS DUBAI, found 2026-10-16
- **Related manual test case:** extra (live-UI review)
- **Automated script:** `BR-ACT-09-UNSCHEDULE-ASKS-FOR-CONFIRMATION.spec.ts`, `BR-BULK-06-BULK-UNSCHEDULE-NAMES-THE-COUNT-AND-ASKS-FOR-CONFIRMATION.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Schedule a report and click the Unschedule icon on its card (or tick two scheduled cards and choose Unschedule Selected).

## Expected result
A confirmation like the one Delete shows ("Delete Report?").

## Actual result
The schedule is removed at once, with no question.

## Impact
One mis-click stops a report that a buyer expects every day.

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-BR-013-act-09-unschedule-asks-for-confirmation.png`

![KI-BR-013](evidence/KI-BR-013-act-09-unschedule-asks-for-confirmation.png)
