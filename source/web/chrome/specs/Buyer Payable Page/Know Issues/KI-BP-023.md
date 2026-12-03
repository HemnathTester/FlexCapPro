# KI-BP-023 — The grid cell Agreed Threshold in Days is empty for invoice 3232332

- **Severity:** Low
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Payables > grid column Agreed Threshold in Days
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-22, Buyer "MILTON BUYERS DUBAI" (1202 invoices)
- **Related manual test cases:** extra (gap review 2026-10-31: page shell, columns, faults, layout)
- **Automated scripts (tagged @known-defect):** `BP-S23-COL-01-EVERY-GRID-CELL-OF-THE-FIRST-TEN-ROWS-OF-FIVE-VIEWS-ALL-SETTLED-PARTIALL.spec.ts`

## Steps to reproduce
Open Pay invoices and look at invoice 3232332 (the service holds agreedThresholdDays 10).

## Expected result
The cell shows 10 like every other row.

## Actual result
The cell is empty; the other 41 rows checked in five views match the service in every column.

## Impact
The threshold of that invoice cannot be read from the grid.

## What the run recorded
- BP-S23-COL-01: expect(received).toEqual(expected) // deep equality | - Expected - 1

## Evidence
Screenshot taken by the run at the point of failure (BP-S23-COL-01): `evidence/KI-BP-023-s23-col-01-every-grid-cell-of-the-first-ten-rows-of-five-.png`

![KI-BP-023](evidence/KI-BP-023-s23-col-01-every-grid-cell-of-the-first-ten-rows-of-five-.png)
