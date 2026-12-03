# KI-BE-005 — Stakeholder shares adding up to 120% are accepted

- **Severity:** High
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Onboarding wizard > Stakeholder Details
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-22, Buyer "MILTON BUYERS DUBAI" (one entity)
- **Automated scripts (tagged @known-defect):** `BE-WIZ-SH-SHARE-SUM01-SHARES-OVER-100-REJECTED.spec.ts`

## Steps to reproduce
Add stakeholders of 60% and 60%.

## Expected result
A total over 100% is refused with a message.

## Actual result
Both stakeholders are accepted.

## Impact
Ownership data feeds KYC.

## What the run recorded
- BE-WIZ-SH-SHARE-SUM01-SHARES-OVER-100-REJECTED: a total of 120% must not be accepted

## Evidence
Screenshot taken by the run at the point of failure (BE-WIZ-SH-SHARE-SUM01-SHARES-OVER-100-REJECTED): `evidence/KI-BE-005-wiz-sh-share-sum01-shares-over-100-rejected.png`

![KI-BE-005](evidence/KI-BE-005-wiz-sh-share-sum01-shares-over-100-rejected.png)
