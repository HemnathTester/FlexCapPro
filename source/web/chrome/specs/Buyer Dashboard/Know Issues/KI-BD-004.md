# KI-BD-004 — The aging bucket counts add up to 80 but the Overdue Invoices tile says 85

- **Severity:** Medium
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Dashboard > Invoice Aging vs Payables
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-21/22, Buyer "MILTON BUYERS DUBAI"
- **Related manual test cases:** TC_CALC_AGING_SUM_02
- **Automated scripts (tagged @known-defect):** `BD-CAL-12-AGING-INVOICE-COUNT-MATCHES-THE-OVERDUE-TILE.spec.ts`

## Steps to reproduce
Add the invoice counts of the Invoice Aging buckets and compare with the Overdue Invoices tile on Payables.

## Expected result
The two numbers agree (85).

## Actual result
The aging buckets total 80 invoices; the tile shows 85.

## Impact
The two views of overdue invoices disagree by 5 invoices.

## What the run recorded
- BD-CAL-12: aging 80 vs Overdue Invoices tile 85 | expect(received).toBe(expected) // Object.is equality

## Evidence
Screenshot taken by the run at the point of failure (BD-CAL-12): `evidence/KI-BD-004-cal-12-aging-invoice-count-matches-the-overdue-tile.png`

![KI-BD-004](evidence/KI-BD-004-cal-12-aging-invoice-count-matches-the-overdue-tile.png)
