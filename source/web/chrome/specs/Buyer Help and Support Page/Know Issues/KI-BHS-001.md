# KI-BHS-001 — Terms & Conditions and Privacy Policy still show Lorem Ipsum placeholder text

- **Severity:** High
- **Status:** Open (captured only; not raised with the dev team yet). The same defect exists on the Supplier Help page (KI-001).
- **Area:** Help > Terms & Conditions
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-21, Buyer "MILTON BUYERS DUBAI"
- **Related manual test case:** TC_TNC_04
- **Automated script:** `BHS-TNC-NO-PLACEHOLDER-TEXT.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Sign in as the Supplier, select the entity, open Help.
2. Open the "Terms & Conditions" tab.
3. Read the Terms & Conditions and the Privacy Policy sections.

## Expected result
Final, legally reviewed Terms & Conditions and Privacy Policy text.

## Actual result
Both sections contain the "Lorem Ipsum is simply dummy text of the printing and typesetting industry..." placeholder.

## Impact
Users see no legal content. Must be replaced before release.

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-BHS-001-tnc-no-placeholder-text.png`

![KI-BHS-001](evidence/KI-BHS-001-tnc-no-placeholder-text.png)
