# KI-AS-004 — The form for editing a supplier is titled and labelled for a Buyer

- **Severity:** Low
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Supplier detail > Edit Supplier
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, Buyer MILTON BUYERS DUBAI, found 2026-10-21
- **Related manual test case:** extra
- **Automated script:** `AS-EDIT-10-EDIT-FORM-DOES-NOT-CALL-A-SUPPLIER-A-BUYER.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Open the Edit Supplier form.

## Expected result
Title and labels talk about the supplier.

## Actual result
The title is "Update Buyer Details" and the boxes are called Buyer Commercial License Number, Buyer TRN Number, Buyer Unique ID and Buyer Email.

## Impact
Confusing wording; suggests the buyer-details form was reused for suppliers.

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-AS-004-edit-10-edit-form-does-not-call-a-supplier-a-buyer.png`

![KI-AS-004](evidence/KI-AS-004-edit-10-edit-form-does-not-call-a-supplier-a-buyer.png)
