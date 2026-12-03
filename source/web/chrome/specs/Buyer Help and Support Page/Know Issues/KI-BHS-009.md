# KI-BHS-009 — The FAQ on the buyer's Help page is written for suppliers

- **Severity:** Low
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Help > FAQ
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-21, Buyer "MILTON BUYERS DUBAI"
- **Related manual test case:** extra (no manual case)
- **Automated script:** `BHS-FAQ-ANSWERS-ARE-WRITTEN-FOR-BUYERS.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Sign in as the Buyer and open Help (FAQ tab).
2. Open "How do I submit an invoice?" and read the answer.

## Expected result
FAQ questions and answers that apply to a buyer (or are neutral for both roles).

## Actual result
The Buyer Help page shows the same three questions as the Supplier page. The first answer starts "Suppliers have the convenience of submitting invoices through two methods: a bulk CSV upload or manually via the portal ...". A buyer does not submit invoices.

## Impact
Buyers read instructions that are meant for suppliers. **OQ-BHS-1:** confirm with the BA whether the buyer should have its own FAQ.

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-BHS-009-faq-answers-are-written-for-buyers.png`

![KI-BHS-009](evidence/KI-BHS-009-faq-answers-are-written-for-buyers.png)
