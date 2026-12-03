# KI-BP-017 — Four amount columns of the Excel export hold the date 01-Jan-2000 instead of an amount

- **Severity:** Medium
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Payables > Export to Excel
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-22, Buyer "MILTON BUYERS DUBAI" (1202 invoices)
- **Related manual test cases:** extra
- **Automated scripts (tagged @known-defect):** `BP-S15-EXP-04-IN-THE-EXCEL-FILE-THE-AMOUNT-COLUMNS-OFFLINE-SETTLED-ONLINE-PAID-RECON.spec.ts`

## Steps to reproduce
Press the Excel icon above the grid and open Invoices.xlsx: columns Offline Settled Amount, Online Paid Amount, Reconciled Amount, Pending Reconciliation Amount.

## Expected result
Those columns hold amounts (0 or the real value).

## Actual result
All 1219 rows hold the date 01-Jan-2000.

## Impact
The export cannot be used to see offline or reconciled amounts.

## What the run recorded
- BP-S15-EXP-04: rows whose amount columns hold 01-Jan-2000: 1219 of 1219 (first: QABMVOY09MCMPD) | expect(received).toBe(expected) // Object.is equality

## Evidence
Screenshot taken by the run at the point of failure (BP-S15-EXP-04): `evidence/KI-BP-017-s15-exp-04-in-the-excel-file-the-amount-columns-offline-s.png`

![KI-BP-017](evidence/KI-BP-017-s15-exp-04-in-the-excel-file-the-amount-columns-offline-s.png)
