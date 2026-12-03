# KI-BC-005 — The same card can be saved again and every copy is marked Primary

- **Severity:** High
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Add New Card / Saved Cards
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-22, Buyer "MILTON BUYERS DUBAI"
- **Related manual test cases:** extra
- **Automated scripts (tagged @known-defect):** `BC-S5-ADD-02-SAME-CARD-CANNOT-BE-SAVED-TWICE.spec.ts`

## Steps to reproduce
Save the test card, then save the same card (same number, same currency) again.

## Expected result
The second save is refused, or replaces the first, so one copy is listed with one Primary badge.

## Actual result
Both copies are listed and each one carries the Primary badge (seen with six copies on 2026-10-22).

## Impact
Duplicate cards and several Primary cards make it unclear which card pays. The script deletes the extra copy itself.

## What the run recorded
- BC-S5-ADD-02: one copy of the same card is listed

## Evidence
Screenshot taken by the run at the point of failure (BC-S5-ADD-02): `evidence/KI-BC-005-s5-add-02-same-card-cannot-be-saved-twice.png`

![KI-BC-005](evidence/KI-BC-005-s5-add-02-same-card-cannot-be-saved-twice.png)
