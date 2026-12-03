# KI-BP-020 — Quick View shows PAID for an invoice the grid shows as PARTIALLY PAID OFFLINE

- **Severity:** Medium
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Payables > Quick View
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-22, Buyer "MILTON BUYERS DUBAI" (1202 invoices)
- **Related manual test cases:** extra (gap review 2026-10-30)
- **Automated scripts (tagged @known-defect):** `BP-S20-STAT-06-THE-GRID-ROW-QUICK-VIEW-AND-INVOICE-TRACKER-OF-A-PARTLY-SETTLED-OFFLINE-.spec.ts`

## Steps to reproduce
Open the Quick View of INVOICEE_023 (status PARTIALLY PAID OFFLINE in the grid).

## Expected result
Quick View and grid show the same Payment Status.

## Actual result
Grid: PARTIALLY PAID OFFLINE. Quick View: Payment Status PAID.

## Impact
The Buyer reads an invoice as fully paid although part of it is still due.

## What the run recorded
- BP-S20-STAT-06: Quick View status = grid status | expect(received).toContain(expected) // indexOf

## Evidence
Screenshot taken by the run at the point of failure (BP-S20-STAT-06): `evidence/KI-BP-020-s20-stat-06-the-grid-row-quick-view-and-invoice-tracker-o.png`

![KI-BP-020](evidence/KI-BP-020-s20-stat-06-the-grid-row-quick-view-and-invoice-tracker-o.png)
