# KI-BP-021 — On Beyond Threshold the Partially Settled, Outstanding and Overdue tiles do not match the rows they filter to

- **Severity:** Medium
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Payables > Beyond Threshold > tiles
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-22, Buyer "MILTON BUYERS DUBAI" (1202 invoices)
- **Related manual test cases:** extra (Beyond Threshold view)
- **Automated scripts (tagged @known-defect):** `BP-S19-BEY-06-ON-BEYOND-THRESHOLD-THE-OUTSTANDING-OVERDUE-AND-PARTIALLY-SETTLED-TILES-.spec.ts`

## Steps to reproduce
Open Beyond Threshold and click the tiles Partially Settled (3), Outstanding Invoices (79) and Overdue Invoices (79).

## Expected result
Each tile filters to as many rows as its number.

## Actual result
The tiles filter to 2, 74 and 76 rows.

## Impact
The tile numbers cannot be trusted on this screen.

## What the run recorded
- BP-S19-BEY-06: expect(received).toEqual(expected) // deep equality | - Expected - 1

## Evidence
Screenshot taken by the run at the point of failure (BP-S19-BEY-06): `evidence/KI-BP-021-s19-bey-06-on-beyond-threshold-the-outstanding-overdue-an.png`

![KI-BP-021](evidence/KI-BP-021-s19-bey-06-on-beyond-threshold-the-outstanding-overdue-an.png)
