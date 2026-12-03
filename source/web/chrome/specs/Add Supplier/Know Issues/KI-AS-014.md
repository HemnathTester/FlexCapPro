# KI-AS-014 — A double-click on Add Supplier sends two create requests

- **Severity:** Medium
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Add New Supplier pop-up > Add Supplier button
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, Buyer MILTON BUYERS DUBAI, found 2026-10-21
- **Related manual test case:** extra
- **Automated script:** `AS-ADD-10-DOUBLE-CLICK-SENDS-ONE-CREATE-REQUEST.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Fill the pop-up with valid data (the request is answered locally).
2. Double-click Add Supplier.

## Expected result
One request.

## Actual result
Two `POST supplierCreationByBuyer` requests are sent.

## Impact
The server may create two mappings; the second is only stopped because it repeats the Licence/TRN.

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-AS-014-add-10-double-click-sends-one-create-request.png`

![KI-AS-014](evidence/KI-AS-014-add-10-double-click-sends-one-create-request.png)
