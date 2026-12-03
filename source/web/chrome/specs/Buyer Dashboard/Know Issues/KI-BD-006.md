# KI-BD-006 — All Details on Payments Due and Invoice Settled opens Payables with an empty list (the list is never requested)

- **Severity:** High
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Dashboard > All Details
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-21/22, Buyer "MILTON BUYERS DUBAI"
- **Related manual test cases:** TC_BPAYDUE_DETAILS_01, TC_BPAID_DETAILS_01
- **Automated scripts (tagged @known-defect):** `BD-DUE-04-ALL-DETAILS-OPENS-THE-PAYMENTS-LIST.spec.ts`, `BD-E2E-02-ALL-DETAILS-TO-AN-INVOICE-AND-BACK-TO-THE-DASHBOARD.spec.ts`, `BD-PAID-05-ALL-DETAILS-OPENS-THE-INVOICE-LIST.spec.ts`

## Steps to reproduce
Press All Details on Payments Due (or Invoice Settled), which opens /freightForwarders/payables.

## Expected result
Payables lists the invoices behind the block (the block shows data).

## Actual result
Payables opens at "Showing 0 to 0 of 0" with no rows and the page sends no invoice list request, although the last 7 days hold a settled invoice and 85 invoices are outstanding.

## Impact
The link that should drill into the data shows nothing.

## What the run recorded
- BD-DUE-04: expect(locator).toBeVisible() failed | Locator: locator('table tbody tr').first()
- BD-E2E-02: Test timeout of 300000ms exceeded.
- BD-PAID-05: expect(locator).toBeVisible() failed | Locator: locator('table tbody tr').first()

## Evidence
Screenshot taken by the run at the point of failure (BD-DUE-04): `evidence/KI-BD-006-due-04-all-details-opens-the-payments-list.png`

![KI-BD-006](evidence/KI-BD-006-due-04-all-details-opens-the-payments-list.png)
