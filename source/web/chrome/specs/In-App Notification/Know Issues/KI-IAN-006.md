# KI-IAN-006 — "You added N/A as a supplier": the notification does not name the supplier

- **Severity:** Medium
- **Status:** Open (captured only; not raised with the dev team yet, standing owner decision)
- **Area:** Add Supplier notification
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-11-04, Buyer "MILTON BUYERS DUBAI" / Supplier "PRODUBAI AIRLINES"
- **Related manual test case:** TC_IAN_044
- **Automated script:** `IAN-DATA-16-SUPPLIER-ADDED-NOTIFICATION-NAMES-THE-SUPPLIER.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Sign in as the Buyer, open the bell and look for "You added ... as a supplier".

## Expected result
The supplier's name is shown ("You added Prosup as a supplier, now mapped to MILTON BUYERS.").

## Actual result
Four notifications (21 Oct 2026) read "You added N/A as a supplier, now mapped to MILTON BUYERS." The supplier name is missing. Other notifications of the same kind show a number or name.

## Impact
The user cannot tell which supplier was added.

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-IAN-006-ian-data-16-supplier-added-notification-names-the-supplier.png`

![KI-IAN-006](evidence/KI-IAN-006-ian-data-16-supplier-added-notification-names-the-supplier.png)
