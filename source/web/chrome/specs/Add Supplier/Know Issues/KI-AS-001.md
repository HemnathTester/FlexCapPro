# KI-AS-001 — The Edit Supplier form opens empty instead of pre-filled

- **Severity:** High
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Supplier detail > Edit Supplier
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, Buyer MILTON BUYERS DUBAI, found 2026-10-21
- **Related manual test case:** TC-FUNC-016
- **Automated script:** `AS-EDIT-01-EDIT-FORM-OPENS-PREFILLED-WITH-THE-SUPPLIER-DATA.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Open Suppliers, press View Details on a supplier.
2. Press Edit Supplier.

## Expected result
The Update Details form shows the supplier’s current values.

## Actual result
Every box is empty. The call that should fill the form, `GET /auth/users/getBuyerDetailsByBuyerId?buyerId=...&supplierId=...`, answers HTTP 403.

## Impact
The buyer has to retype all mandatory fields to change one value, and cannot see what is stored.

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-AS-001-edit-01-edit-form-opens-prefilled-with-the-supplier-data.png`

![KI-AS-001](evidence/KI-AS-001-edit-01-edit-form-opens-prefilled-with-the-supplier-data.png)
