# KI-SE-029 — Stakeholder shares adding up to 120% are accepted

- **Severity:** High
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Onboarding wizard > Stakeholder Details
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, confirmed 2026-10-22, Supplier "PRODUBAI AIRLINES - Dubai"
- **Automated scripts (tagged @known-defect):** `SE-WIZ-SH-SHARE-SUM01-SHARES-OVER-100-REJECTED.spec.ts`

## Steps to reproduce
Add stakeholders of 60% and 60%.

## Expected result
A total over 100% is refused with a message.

## Actual result
Both stakeholders are accepted.

## Impact
Ownership data feeds KYC. Same defect as KI-BE-005.

## What the run recorded
- SE-WIZ-SH-SHARE: a total of 120% must not be accepted

## Evidence
Screenshot taken by the run at the point of failure (SE-WIZ-SH-SHARE): `evidence/KI-SE-029-wiz-sh-share-sum01-shares-over-100-rejected.png`

![KI-SE-029](evidence/KI-SE-029-wiz-sh-share-sum01-shares-over-100-rejected.png)
