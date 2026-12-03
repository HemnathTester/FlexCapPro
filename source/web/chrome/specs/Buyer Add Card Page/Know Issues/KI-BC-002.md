# KI-BC-002 — The delete confirmation does not say which card is being deleted

- **Severity:** Low
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Saved Cards > delete
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-22, Buyer "MILTON BUYERS DUBAI"
- **Related manual test cases:** TC-FUNC-015
- **Automated scripts (tagged @known-defect):** `BC-S1-DEL-02-CONFIRMATION-NAMES-THE-CARD-ENDING.spec.ts`

## Steps to reproduce
Press the delete icon of a saved card.

## Expected result
The dialog names the card ("Are you sure? You want to delete the card ending 0008").

## Actual result
The dialog says only "Are you sure? You want to delete the card".

## Impact
With several cards the Buyer cannot tell which one will be removed.

## What the run recorded
- BC-S1-DEL-02: the dialog says which card is deleted

## Evidence
Screenshot taken by the run at the point of failure (BC-S1-DEL-02): `evidence/KI-BC-002-s1-del-02-confirmation-names-the-card-ending.png`

![KI-BC-002](evidence/KI-BC-002-s1-del-02-confirmation-names-the-card-ending.png)
