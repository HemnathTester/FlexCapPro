# KI-BR-003 — Select All stays ticked after one card is unticked

- **Severity:** Low
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Saved Reports > Select All
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, Buyer MILTON BUYERS DUBAI, found 2026-10-16
- **Related manual test case:** TC_SELECTALL_04
- **Automated script:** `BR-SELALL-04-UNTICKING-ONE-CARD-UPDATES-SELECT-ALL.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Open Saved Reports with at least two saved reports.
2. Tick Select All in the Saved panel.
3. Untick one card.

## Expected result
The Select All box is no longer fully ticked.

## Actual result
Select All stays ticked while one card is unticked.

## Impact
The user cannot tell from Select All that not every report is selected before a bulk Delete or Schedule.

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-BR-003-selall-04-unticking-one-card-updates-select-all.png`

![KI-BR-003](evidence/KI-BR-003-selall-04-unticking-one-card-updates-select-all.png)
