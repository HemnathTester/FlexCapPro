# KI-AS-007 — Deleting a supplier without invoices fails, so a created supplier can never be removed

- **Severity:** High
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Suppliers grid > Delete
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, Buyer MILTON BUYERS DUBAI, found 2026-10-21
- **Related manual test case:** extra
- **Automated script:** `AS-DEL-03-CONFIRMED-DELETE-REMOVES-THE-SUPPLIER.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Open Suppliers.
2. Press the Delete icon of a supplier with 0 invoices, then "Yes, Delete".

## Expected result
The supplier disappears from the list.

## Actual result
`DELETE /auth/buyerSupplierMapping/delete-client/BUYER/<id>/<buyer>` answers HTTP 200 with `{"code":500,"message":"Cannot delete supplier mapping. Mapping not found."}`; the supplier stays.

## Impact
Test and wrong suppliers cannot be removed. QA suppliers left in UAT: QA-AUTO-SUP-a-mvhpn835 (shared), @@@###mvhprwc7, QA-AUTO-SUP-dup-mvhpzysi and one QA-AUTO-SUP-<id> per run of AS-ADD-02 (first: QA-AUTO-SUP-mvhq8r0i41). The delete also reports failure with HTTP 200.

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-AS-007-del-03-confirmed-delete-removes-the-supplier.png`

![KI-AS-007](evidence/KI-AS-007-del-03-confirmed-delete-removes-the-supplier.png)
