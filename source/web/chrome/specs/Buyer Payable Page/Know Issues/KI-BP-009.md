# KI-BP-009 — The Tax Invoice of a Pending invoice past its threshold still offers "Click here to PAY"

- **Severity:** Low
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Tax Invoice (PDF)
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-22, Buyer "MILTON BUYERS DUBAI" (1202 invoices)
- **Related manual test cases:** extra (owner rule: no payment after the threshold days)
- **Automated scripts (tagged @known-defect):** `BP-S8-LATE-04-PAST-THRESHOLD-INVOICE-STILL-CARRIES-A-PAY-LINK.spec.ts`

## Steps to reproduce
Open the Tax Invoice of INVOICEE_0401 (threshold 2026-09-19) and press its pay link.

## Expected result
No pay link after the threshold (the Buyer is not allowed to pay).

## Actual result
The PDF still carries the link; it opens "Payment Link Error: Unable to start payment for this invoice". The refusal itself is right (BP-S8-LATE-01..03 pass for three invoices).

## Impact
A misleading offer. OQ-BP-10.

## What the run recorded
- BP-S8-LATE-04: INVOICEE_0401 (threshold 2026-09-19) must not offer a pay link | expect(received).not.toContain(expected) // indexOf

## Evidence
Screenshot taken by the run at the point of failure (BP-S8-LATE-04): `evidence/KI-BP-009-s8-late-04-past-threshold-invoice-still-carries-a-pay-lin.png`

![KI-BP-009](evidence/KI-BP-009-s8-late-04-past-threshold-invoice-still-carries-a-pay-lin.png)
