# KI-BD-005 — Selecting a listed supplier in Spend Analysis returns "You do not have access to this business." (403)

- **Severity:** Medium
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Dashboard > Spend Analysis
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-21/22, Buyer "MILTON BUYERS DUBAI"
- **Related manual test cases:** TC_CALC_AVGPAYDAYS_02
- **Automated scripts (tagged @known-defect):** `BD-CAL-17-SUPPLIER-WITHOUT-SETTLED-INVOICES-GIVES-NO-NAN.spec.ts`

## Steps to reproduce
Open the supplier pill of Spend Analysis and choose QA-AUTO-SUP-a-mvhpn835 (a supplier created by this Buyer).

## Expected result
The block shows that supplier (or an empty state).

## Actual result
The service answers 403 "You do not have access to this business." and the block does not update.

## Impact
A supplier that is in the Buyer's own list cannot be analysed. Check whether it depends on the supplier being approved.

## What the run recorded
- BD-CAL-17: /auth/dashboard/credit-review?supplierBusinessId=1135&buyerBusinessId=44&relationshipManagerId=&year=&regionId=1 | expect(received).toBe(expected) // Object.is equality

## Evidence
Screenshot taken by the run at the point of failure (BD-CAL-17): `evidence/KI-BD-005-cal-17-supplier-without-settled-invoices-gives-no-nan.png`

![KI-BD-005](evidence/KI-BD-005-cal-17-supplier-without-settled-invoices-gives-no-nan.png)
