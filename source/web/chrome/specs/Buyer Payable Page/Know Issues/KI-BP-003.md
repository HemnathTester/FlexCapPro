# KI-BP-003 — The service hands out a pay link for an invoice that is already PAID

- **Severity:** Low
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Tax Invoice (service by-invoice-number)
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-22, Buyer "MILTON BUYERS DUBAI" (1202 invoices)
- **Related manual test cases:** TC_PAY_036
- **Automated scripts (tagged @known-defect):** `BP-S3-TAX-06-SETTLED-INVOICE-SERVICE-STOPS-GIVING-A-PAY-LINK.spec.ts`

## Steps to reproduce
Open the Tax Invoice of a PAID invoice (INNN1); read paymentLink in GET /auth/invoice/by-invoice-number.

## Expected result
No pay link for an invoice with nothing left to pay (the PDF itself has none).

## Actual result
The service still returns https://uat.freightpay.flexcappro.com/pay-by-link/<id> for the PAID invoice.

## Impact
A usable link for a settled invoice. The link was not opened: opening a pay link starts a real payment.

## What the run recorded
- BP-S3-TAX-06: a PAID invoice has no pay link | expect(received).toBeFalsy()

## Evidence
Screenshot taken by the run at the point of failure (BP-S3-TAX-06): `evidence/KI-BP-003-s3-tax-06-settled-invoice-service-stops-giving-a-pay-link.png`

![KI-BP-003](evidence/KI-BP-003-s3-tax-06-settled-invoice-service-stops-giving-a-pay-link.png)
