# KI-BP-014 — The Invoice Settled Date stays "-" for invoices paid in the app

- **Severity:** Medium
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Payables > column Invoice Settled Date
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-22, Buyer "MILTON BUYERS DUBAI" (1202 invoices)
- **Related manual test cases:** extra (Invoice Settled Date)
- **Automated scripts (tagged @known-defect):** `BP-S13-AFTERPAY-02-SETTLED-DATE-IS-FILLED-FOR-INVOICES-PAID-IN-THE-APP.spec.ts`

## Steps to reproduce
Pay an invoice (pay link or bulk file), open Payables, find it (status PAID) and read the Invoice Settled Date.

## Expected result
The date of the payment is shown.

## Actual result
It shows "-" for every invoice paid in the app (card via the PDF button, bulk files). Only 5 of 1076 PAID invoices have a settled date; the service has a payment date but no settled date for them.

## Impact
The Buyer cannot see when an invoice was settled; the Invoices Settled reports lack the date.

## What the run recorded
- BP-S13-AFTERPAY-02: QABMVKUN808PDF is PAID | expect(received).toMatch(expected)

## Evidence
Screenshot taken by the run at the point of failure (BP-S13-AFTERPAY-02): `evidence/KI-BP-014-s13-afterpay-02-settled-date-is-filled-for-invoices-paid-.png`

![KI-BP-014](evidence/KI-BP-014-s13-afterpay-02-settled-date-is-filled-for-invoices-paid-.png)
