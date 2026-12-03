# KI-AS-010 — Payment Status is shown as a code (PARTIALLY_PAID)

- **Severity:** Low
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Supplier detail > Invoices
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, Buyer MILTON BUYERS DUBAI, found 2026-10-21
- **Related manual test case:** extra
- **Automated script:** `AS-DET-15-PAYMENT-STATUS-IS-WRITTEN-IN-WORDS.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Open the Invoices tab of PRODUBAI AIRLINES, choose 50 per page.
2. Read the Payment Status column.

## Expected result
Words such as PARTIALLY PAID (as in the Invoice Master and the reports).

## Actual result
The grid shows PARTIALLY_PAID with an underscore.

## Impact
Inconsistent wording across screens.

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-AS-010-det-15-payment-status-is-written-in-words.png`

![KI-AS-010](evidence/KI-AS-010-det-15-payment-status-is-written-in-words.png)
