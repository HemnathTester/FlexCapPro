# KI-BP-001 — The number on a summary tile is not the number of rows it filters to

- **Severity:** Medium
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Payables > summary tiles
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-22, Buyer "MILTON BUYERS DUBAI" (1202 invoices)
- **Related manual test cases:** TC_PAY_003, TC_PAY_004, TC_PAY_006, TC_PAY_007
- **Automated scripts (tagged @known-defect):** `BP-S1-TILE-02-COUNT-SETTLED-TILE-NUMBER-EQUALS-THE-ROWS-IT-FILTERS-TO.spec.ts`, `BP-S1-TILE-03-COUNT-PARTIALLY-SETTLED-TILE-NUMBER-EQUALS-THE-ROWS-IT-FILTERS-TO.spec.ts`, `BP-S1-TILE-05-COUNT-OUTSTANDING-TILE-NUMBER-EQUALS-THE-ROWS-IT-FILTERS-TO.spec.ts`, `BP-S1-TILE-07-COUNT-OVERDUE-TILE-NUMBER-EQUALS-THE-ROWS-IT-FILTERS-TO.spec.ts`

## Steps to reproduce
Open Payables, read a tile, click it and read "Showing x to y of z".

## Expected result
The tile number equals the rows the tile filters to.

## Actual result
Invoices Settled says 1066 but lists 1093 (the filter includes the 27 offline-paid invoices the tile does not count), Partially Settled says 3 but lists 2, Outstanding says 85 but lists 80, Overdue says 85 but lists 82. Only Offline Settled agrees (27).

## Impact
The Buyer cannot trust the tiles as an invoice count. Related to KI-BD-004 and KI-BD-011 (other page-to-page differences). Ask the BA which statuses each tile counts (OQ-BP-2).

## What the run recorded
- BP-S1-TILE-02: the tile says 1067 | expect(received).toBe(expected) // Object.is equality
- BP-S1-TILE-03: the tile says 3 | expect(received).toBe(expected) // Object.is equality
- BP-S1-TILE-05: the tile says 79 | expect(received).toBe(expected) // Object.is equality
- BP-S1-TILE-07: the tile says 79 | expect(received).toBe(expected) // Object.is equality

## Evidence
Screenshot taken by the run at the point of failure (BP-S1-TILE-02): `evidence/KI-BP-001-s1-tile-02-count-settled-tile-number-equals-the-rows-it-f.png`

![KI-BP-001](evidence/KI-BP-001-s1-tile-02-count-settled-tile-number-equals-the-rows-it-f.png)
