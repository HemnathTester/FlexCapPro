# KI-AS-005 — The buyer’s own business is listed as one of its suppliers

- **Severity:** Medium
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Suppliers grid
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, Buyer MILTON BUYERS DUBAI, found 2026-10-21
- **Related manual test case:** TC-FUNC-021
- **Automated script:** `AS-GRID-04-BUYERS-OWN-ENTITY-IS-NOT-IN-ITS-SUPPLIER-GRID.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Open Suppliers as MILTON BUYERS DUBAI.
2. Read the supplier names.

## Expected result
The buyer itself is not a supplier row.

## Actual result
A row "MILTON BUYERS" (0 invoices, NO DATA) is listed; it is the buyer’s own business shown in the page header.

## Impact
Self-referencing row; possible data-scoping fault (the manual case flags it).

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-AS-005-grid-04-buyers-own-entity-is-not-in-its-supplier-grid.png`

![KI-AS-005](evidence/KI-AS-005-grid-04-buyers-own-entity-is-not-in-its-supplier-grid.png)
