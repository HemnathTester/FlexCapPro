# KI-BD-008 — Due Amount is not Invoice Amount minus Settled Amount for some invoices

- **Severity:** Medium
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Payables > grid
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-21/22, Buyer "MILTON BUYERS DUBAI"
- **Related manual test cases:** TC_PAY_DUEAMT_01
- **Automated scripts (tagged @known-defect):** `BD-PAY-06-DUE-AMOUNT-EQUALS-AMOUNT-MINUS-SETTLED.spec.ts`

## Steps to reproduce
Compare Invoice Amount, Settled Amount and Due Amount per row (for example Invoicee_0009 and Invoice_0060, both PENDING).

## Expected result
Due = Invoice Amount - Settled Amount.

## Actual result
Invoicee_0009: 1020 - 0 shows 20; Invoice_0060: 100 - 0 shows 50.

## Impact
The amount to pay is wrong or the rule (credit notes, partial payments) is not shown. Ask the BA.

## What the run recorded
- BD-PAY-06: 2 rows do not add up | expect(received).toEqual(expected) // deep equality

## Evidence
Screenshot taken by the run at the point of failure (BD-PAY-06): `evidence/KI-BD-008-pay-06-due-amount-equals-amount-minus-settled.png`

![KI-BD-008](evidence/KI-BD-008-pay-06-due-amount-equals-amount-minus-settled.png)
