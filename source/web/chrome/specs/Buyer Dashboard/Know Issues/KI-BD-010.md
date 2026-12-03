# KI-BD-010 — Dashboard and Payables disagree on the pending totals (and the pending chart script fails)

- **Severity:** Medium
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Dashboard vs Payables
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-21/22, Buyer "MILTON BUYERS DUBAI"
- **Related manual test cases:** TC_BPEND_TREND_01
- **Automated scripts (tagged @known-defect):** `BD-PNDG-01-INVOICE-PENDING-CHART-MATCHES-PAYABLES-OUTSTANDING.spec.ts`, `BD-X-01-DASHBOARD-PENDING-TOTAL-EQUALS-THE-PAYABLES-GRID.spec.ts`, `BD-X-02-PAYABLES-SUMMARY-PENDING-EQUALS-THE-GRID-SUM.spec.ts`

## Steps to reproduce
Compare the Dashboard pending total with the Payables grid and summary.

## Expected result
The totals agree.

## Actual result
The totals differ; the pending chart check also stops with "Cannot read properties of undefined (reading AllQuarters)".

## Impact
Different pages give different pending amounts.

## What the run recorded
- BD-PNDG-01: TypeError: Cannot read properties of undefined (reading 'AllQuarters')
- BD-X-01: Dashboard 83029178.13 vs Payables grid 83027908.13 | expect(received).toBe(expected) // Object.is equality
- BD-X-02: summary vs grid sum 83027908.13 | expect(received).toBe(expected) // Object.is equality

## Evidence
Screenshot taken by the run at the point of failure (BD-PNDG-01): `evidence/KI-BD-010-pndg-01-invoice-pending-chart-matches-payables-outstandin.png`

![KI-BD-010](evidence/KI-BD-010-pndg-01-invoice-pending-chart-matches-payables-outstandin.png)
