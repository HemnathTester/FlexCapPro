# KI-BP-012 — Sorting by Invoice Amount reorders only the ten rows on screen and the second click does not give a descending order

- **Severity:** Medium
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Payables > Invoice Amount heading
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-22, Buyer "MILTON BUYERS DUBAI" (1202 invoices)
- **Related manual test cases:** extra
- **Automated scripts (tagged @known-defect):** `BP-S11-SORT-06-INVOICE-AMOUNT-SECOND-CLICK-SORTS-DESCENDING.spec.ts`, `BP-S11-SORT-07-AMOUNT-SORT-COVERS-EVERY-INVOICE-NOT-ONLY-THE-VISIBLE-PAGE.spec.ts`

## Steps to reproduce
Click Invoice Amount once (ascending) and twice (descending) and read the first row.

## Expected result
The first click shows the smallest invoice of ALL invoices, the second the largest (940,505.36).

## Actual result
The first click shows 100 AED rows (smaller invoices exist, including a 10 AED one); the second click returns to the default order.

## Impact
A sort that covers only the visible page cannot be used to find an invoice.

## What the run recorded
- BP-S11-SORT-06: the first row must hold the largest invoice amount (27265143.36) after the second click | expect(received).toBe(expected) // Object.is equality
- BP-S11-SORT-07: the first row must hold the smallest invoice amount of all 1203 invoices | expect(received).toBe(expected) // Object.is equality

## Evidence
Screenshot taken by the run at the point of failure (BP-S11-SORT-06): `evidence/KI-BP-012-s11-sort-06-invoice-amount-second-click-sorts-descending.png`

![KI-BP-012](evidence/KI-BP-012-s11-sort-06-invoice-amount-second-click-sorts-descending.png)
