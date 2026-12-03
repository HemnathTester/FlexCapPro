# KI-BR-017 — A Monthly schedule for 31 February is accepted

- **Severity:** Medium
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Create Schedule Report pop-up > Monthly
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, Buyer MILTON BUYERS DUBAI, found 2026-10-16
- **Related manual test case:** extra (live-UI review)
- **Automated script:** `BR-FREQ-08-AN-IMPOSSIBLE-MONTHLY-DATE-IS-REFUSED.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Choose Monthly, month February and day 31, then press Schedule Report.

## Expected result
The date is refused or corrected to a real date.

## Actual result
The request with February 31 is sent and accepted.

## Impact
The schedule would never run, with no warning.

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-BR-017-freq-08-an-impossible-monthly-date-is-refused.png`

![KI-BR-017](evidence/KI-BR-017-freq-08-an-impossible-monthly-date-is-refused.png)
