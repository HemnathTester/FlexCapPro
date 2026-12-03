# KI-AS-003 — The Edit icon of a supplier row opens an empty Add New Supplier pop-up

- **Severity:** High
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Suppliers grid > Edit icon
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, Buyer MILTON BUYERS DUBAI, found 2026-10-21
- **Related manual test case:** TC-FUNC-022
- **Automated script:** `AS-GRID-05-ACTION-ICONS-OPEN-THE-RIGHT-SCREEN.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Open Suppliers.
2. Click the Edit (pencil) icon on a supplier row.

## Expected result
The edit form of that supplier opens.

## Actual result
The blank "Add New Supplier" pop-up opens (Supplier Business Name*, Licence, TRN, Unique ID, Email, Country).

## Impact
The buyer may add a duplicate supplier while trying to edit one.

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-AS-003-grid-05-action-icons-open-the-right-screen.png`

![KI-AS-003](evidence/KI-AS-003-grid-05-action-icons-open-the-right-screen.png)
