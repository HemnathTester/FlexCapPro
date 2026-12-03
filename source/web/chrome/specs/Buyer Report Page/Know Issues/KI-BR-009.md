# KI-BR-009 — PAID and PARTIALLY PAID are each listed twice in the status filter

- **Severity:** Low
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Invoice Master > Invoice Status filter
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, Buyer MILTON BUYERS DUBAI, found 2026-10-17
- **Related manual test case:** extra (live-UI review 2026-10-17)
- **Automated script:** `BR-IM-10-STATUS-LIST-HAS-NO-DUPLICATE-OPTIONS.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Open Reports > Invoice Master.
2. Open the Select Invoice Status list and read all options.

## Expected result
Each status appears once.

## Actual result
15 options are listed but 13 are different: PAID and PARTIALLY PAID appear twice.

## Impact
The user cannot tell which of the two PAID entries to pick, and may get different results from each.

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-BR-009-im-10-status-list-has-no-duplicate-options.png`

![KI-BR-009](evidence/KI-BR-009-im-10-status-list-has-no-duplicate-options.png)
