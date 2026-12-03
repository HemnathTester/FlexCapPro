# KI-BHS-002 — An open FAQ question cannot be collapsed by clicking it again

- **Severity:** Low
- **Status:** Open (captured only; not raised with the dev team yet). The same defect exists on the Supplier Help page (KI-002).
- **Area:** Help > FAQ
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-21, Buyer "MILTON BUYERS DUBAI"
- **Related manual test case:** TC_FAQ_04
- **Automated script:** `BHS-FAQ-COLLAPSE-OPEN-QUESTION.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Open Help (FAQ tab).
2. Click "How do I submit an invoice?" so the answer opens.
3. Click the same question again.

## Expected result
The answer hides again and the chevron returns to the collapsed state.

## Actual result
The answer stays open. The only way to close an answer is to open another question, so the last opened answer can never be hidden.

## Impact
Minor usability problem. Owner decision 2026-10-13: this is an issue; the test case stays failing until fixed.

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-BHS-002-faq-collapse-open-question.png`

![KI-BHS-002](evidence/KI-BHS-002-faq-collapse-open-question.png)
