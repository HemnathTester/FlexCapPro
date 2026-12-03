# KI-AS-017 — When the supplier list cannot be loaded the page looks like the buyer has no suppliers

- **Severity:** High
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Suppliers page > list
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, Buyer MILTON BUYERS DUBAI, found 2026-10-21
- **Related manual test case:** extra
- **Automated script:** `AS-API-01-FAILING-SUPPLIER-LIST-SHOWS-AN-ERROR.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Make `GET /auth/analytics/get-client-summary/<buyer>` answer HTTP 500 (simulated locally).
2. Open Suppliers.

## Expected result
An error message.

## Actual result
Total Suppliers 0, empty list and an Add Supplier button; no error.

## Impact
A buyer may think all their suppliers were lost (same pattern as KI-SE-006 and KI-BR-015).

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-AS-017-api-01-failing-supplier-list-shows-an-error.png`

![KI-AS-017](evidence/KI-AS-017-api-01-failing-supplier-list-shows-an-error.png)
