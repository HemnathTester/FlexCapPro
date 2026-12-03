# KI-BR-007 — Spaces around the name are kept and a name of only spaces is accepted

- **Severity:** Medium
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Create Schedule Report pop-up > Report Name
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, Buyer MILTON BUYERS DUBAI, found 2026-10-16
- **Related manual test case:** TC_SCHED_NAME_05 (and extra BR-NAME-07)
- **Automated script:** `BR-NAME-05-SPACES-AROUND-THE-REPORT-NAME-ARE-TRIMMED.spec.ts`, `BR-NAME-07-A-REPORT-NAME-OF-SPACES-ONLY-IS-REFUSED.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Open the Schedule pop-up.
2. Type three spaces as Report Name and press Schedule Report; repeat with spaces around a normal name.

## Expected result
Spaces at the ends are removed; a name of only spaces is treated as empty ("Report Name is required").

## Actual result
The name is sent with its spaces and the three-space name is accepted and scheduled.

## Impact
Reports with a blank-looking name can be scheduled and are hard to find or delete.

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-BR-007-name-05-spaces-around-the-report-name-are-trimmed.png`

![KI-BR-007](evidence/KI-BR-007-name-05-spaces-around-the-report-name-are-trimmed.png)
