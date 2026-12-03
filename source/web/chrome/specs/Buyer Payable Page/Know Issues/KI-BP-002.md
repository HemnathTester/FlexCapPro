# KI-BP-002 — INVOICE REJECT is offered for a PAID invoice

- **Severity:** High
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Payables > selection bar
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-22, Buyer "MILTON BUYERS DUBAI" (1202 invoices)
- **Related manual test cases:** TC_PAY_028, extra
- **Automated scripts (tagged @known-defect):** `BP-S2-REJ-08-REJECT-IS-NOT-OFFERED-FOR-A-SETTLED-INVOICE.spec.ts`, `BP-S2-REJ-10-HEADER-CHECKBOX-DOES-NOT-OFFER-REJECT-FOR-SETTLED-OR-REJECTED-ROWS.spec.ts`

## Steps to reproduce
Click Invoices Settled and tick the first (PAID) invoice; or tick the header checkbox on the default view (REJECTED, REJECTION DISPUTED and PAID rows).

## Expected result
Reject is not available for an invoice that is not Pending.

## Actual result
INVOICE REJECT and DOWNLOAD appear for the PAID invoice and also when the header checkbox ticks REJECTED, DISPUTED and PAID rows, and the dialog can be opened (nothing was sent).

## Impact
A settled invoice could be sent for rejection. The server may refuse it, which was not tried (it would change data).

## What the run recorded
- BP-S2-REJ-08: INVOICE REJECT must not be available for QAPAYMVKKPMQE (PAID) | expect(received).toBe(expected) // Object.is equality
- BP-S2-REJ-10: INVOICE REJECT must not be offered while REJECTED / PAID rows are ticked (REJECTED, REJECTION DISPUTED BY SUPPLIER) | expect(received).toBe(expected) // Object.is equality

## Evidence
Screenshot taken by the run at the point of failure (BP-S2-REJ-08): `evidence/KI-BP-002-s2-rej-08-reject-is-not-offered-for-a-settled-invoice.png`

![KI-BP-002](evidence/KI-BP-002-s2-rej-08-reject-is-not-offered-for-a-settled-invoice.png)
