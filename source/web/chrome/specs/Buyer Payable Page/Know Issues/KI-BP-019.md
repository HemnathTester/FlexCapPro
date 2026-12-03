# KI-BP-019 — The Excel export rewrites invoice numbers as dates or other text

- **Severity:** High
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Payables and Beyond Threshold > Export to Excel
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-22, Buyer "MILTON BUYERS DUBAI" (1202 invoices)
- **Related manual test cases:** extra (Beyond Threshold view), extra (gap review 2026-10-30)
- **Automated scripts (tagged @known-defect):** `BP-S19-BEY-13B-THE-INVOICE-NUMBERS-IN-THE-EXCEL-EXPORT-OF-BEYOND-THRESHOLD-ARE-THE-INVO.spec.ts`, `BP-S20-STAT-09-THE-INVOICE-NUMBERS-IN-THE-EXCEL-EXPORT-OF-THE-PAY-INVOICES-PAGE-ARE-THE.spec.ts`

## Steps to reproduce
Press the Excel icon above the grid and compare the Invoice Number column with the grid (for example INV-231503, DInvo-313, INVOICE-01).

## Expected result
The Invoice Number column holds the invoice numbers of the grid.

## Actual result
About 975 of the 1,226 numbers on Pay invoices (nine on Beyond Threshold) come out changed, for example INV-231503 as 01-Jan-231503.

## Impact
Invoices cannot be matched back to the Excel file, which makes it useless for reconciliation.

## What the run recorded
- BP-S19-BEY-13B: invoice numbers missing or changed in the file | expect(received).toEqual(expected) // deep equality
- BP-S20-STAT-09: invoice numbers changed or missing in the file | expect(received).toEqual(expected) // deep equality

## Evidence
Screenshot taken by the run at the point of failure (BP-S19-BEY-13B): `evidence/KI-BP-019-s19-bey-13b-the-invoice-numbers-in-the-excel-export-of-be.png`

![KI-BP-019](evidence/KI-BP-019-s19-bey-13b-the-invoice-numbers-in-the-excel-export-of-be.png)
