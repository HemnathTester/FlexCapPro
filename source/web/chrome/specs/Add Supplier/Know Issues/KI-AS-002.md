# KI-AS-002 — Saving the Edit Supplier form fails with 403 and sends only the Unique ID

- **Severity:** High
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Supplier detail > Edit Supplier
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, Buyer MILTON BUYERS DUBAI, found 2026-10-21
- **Related manual test case:** TC-FUNC-017
- **Automated script:** `AS-EDIT-02-SAVING-THE-EDIT-FORM-PERSISTS-THE-CHANGE.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Open the Edit Supplier form of the shared QA supplier and fill all mandatory fields.
2. Press Update and Proceed, then the final button of step 2 (Update Relationship Manager).

## Expected result
The change is saved and shown on the profile.

## Actual result
`PUT /auth/users/updateClientDetails/<id>/<buyer>` is sent with only `{"buyerCode": ...}` and the server answers 403 "This business does not match the requested business type." Step 2 (Relationship Manager Name and Email Address) has empty, disabled boxes. Nothing is saved.

## Impact
A supplier’s details cannot be changed at all (KI-AS-001 and this issue together make the Edit feature unusable).

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-AS-002-edit-02-saving-the-edit-form-persists-the-change.png`

![KI-AS-002](evidence/KI-AS-002-edit-02-saving-the-edit-form-persists-the-change.png)
