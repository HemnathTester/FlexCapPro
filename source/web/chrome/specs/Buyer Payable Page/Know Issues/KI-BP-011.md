# KI-BP-011 — Four column headings show a sort icon but do not sort

- **Severity:** Medium
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Payables > column headings
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-22, Buyer "MILTON BUYERS DUBAI" (1202 invoices)
- **Related manual test cases:** extra
- **Automated scripts (tagged @known-defect):** `BP-S11-SORT-01-INVOICE-NUMBER.spec.ts`, `BP-S11-SORT-02-DUE-DATE.spec.ts`, `BP-S11-SORT-03-PAYMENT-STATUS.spec.ts`, `BP-S11-SORT-04-BUSINESS-NAME.spec.ts`

## Steps to reproduce
Click Invoice Number, Invoice Due Date, Payment Status or Business Name once and twice.

## Expected result
The rows are reordered, ascending then descending.

## Actual result
The rows stay exactly as they were. Only Invoice Amount sorts.

## Impact
The headings promise a function that is not there.

## What the run recorded
- BP-S11-SORT-01: the heading changes the order of the rows | expect(received).toBe(expected) // Object.is equality
- BP-S11-SORT-02: the heading changes the order of the rows | expect(received).toBe(expected) // Object.is equality
- BP-S11-SORT-03: the heading changes the order of the rows | expect(received).toBe(expected) // Object.is equality
- BP-S11-SORT-04: the heading changes the order of the rows | expect(received).toBe(expected) // Object.is equality

## Evidence
Screenshot taken by the run at the point of failure (BP-S11-SORT-01): `evidence/KI-BP-011-s11-sort-01-invoice-number.png`

![KI-BP-011](evidence/KI-BP-011-s11-sort-01-invoice-number.png)
