# KI-BR-002 — Opening a second report card closes the first one

- **Severity:** Low
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Saved Reports > report cards
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, Buyer MILTON BUYERS DUBAI, found 2026-10-16
- **Related manual test case:** TC_ACTION_07
- **Automated script:** `BR-ACT-07-SEVERAL-CARDS-CAN-BE-OPEN-AT-THE-SAME-TIME.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Open Saved Reports with two saved reports.
2. Expand the first card, then expand the second.

## Expected result
Per the manual case the cards open and close independently, so both can be open together.

## Actual result
Only one preview is open at a time: opening the second closes the first.

## Impact
Possibly by design (an accordion). **OQ-BR-3:** confirm with the BA which behaviour is intended; the script follows the manual case.

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-BR-002-act-07-several-cards-can-be-open-at-the-same-time.png`

![KI-BR-002](evidence/KI-BR-002-act-07-several-cards-can-be-open-at-the-same-time.png)
