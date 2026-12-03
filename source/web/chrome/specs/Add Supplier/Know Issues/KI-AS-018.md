# KI-AS-018 — When the invoice list cannot be loaded the page says "No Invoices Found"

- **Severity:** High
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Supplier detail > Invoices
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, Buyer MILTON BUYERS DUBAI, found 2026-10-21
- **Related manual test case:** extra
- **Automated script:** `AS-API-02-FAILING-INVOICE-LIST-SHOWS-AN-ERROR.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Make `GET /auth/invoice/supplierAndBuyerInvoices/...` answer HTTP 500 (simulated locally).
2. Open the Invoices tab of PRODUBAI AIRLINES.

## Expected result
An error message.

## Actual result
All six tiles read 0 and the grid says "No Invoices Found", no error.

## Impact
A failure looks like a supplier with no invoices.

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-AS-018-api-02-failing-invoice-list-shows-an-error.png`

![KI-AS-018](evidence/KI-AS-018-api-02-failing-invoice-list-shows-an-error.png)
