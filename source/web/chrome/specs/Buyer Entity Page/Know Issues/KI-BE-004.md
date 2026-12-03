# KI-BE-004 — Stakeholder and Signatory: invalid ID numbers, implausible birth dates and e-mails without a domain are accepted

- **Severity:** Medium
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Onboarding wizard > Stakeholder / Authorized Signatory
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-22, Buyer "MILTON BUYERS DUBAI" (one entity)
- **Automated scripts (tagged @known-defect):** `BE-WIZ-AS-DOB-05-IMPLAUSIBLE-OLD-DATE-OF-BIRTH-REJECTED.spec.ts`, `BE-WIZ-AS-EMAIL-04-EMAIL-WITHOUT-DOMAIN-EXTENSION-REJECTED.spec.ts`, `BE-WIZ-AS-IDNUM-03-INVALID-ID-NUMBER-REJECTED.spec.ts`, `BE-WIZ-SH-DOB-05-IMPLAUSIBLE-OLD-DATE-OF-BIRTH-REJECTED.spec.ts`, `BE-WIZ-SH-IDNUM-03-INVALID-ID-NUMBER-REJECTED.spec.ts`

## Steps to reproduce
Enter ID 12@#$ or 784-abc-###, a birth date in 1880, or user@x, then add / proceed.

## Expected result
Each value is refused with a message.

## Actual result
The value is accepted and the stakeholder is added / the step completes.

## Impact
Same defect as KI-SE (the Supplier wizard).

## What the run recorded
- BE-WIZ-AS-DOB-05-IMPLAUSIBLE-OLD-DATE-OF-BIRTH-REJECTED: a birth date in 1880 cannot complete the step
- BE-WIZ-AS-EMAIL-04-EMAIL-WITHOUT-DOMAIN-EXTENSION-REJECTED: a message for user@x
- BE-WIZ-AS-IDNUM-03-INVALID-ID-NUMBER-REJECTED: a message for 784-abc-###
- BE-WIZ-SH-DOB-05-IMPLAUSIBLE-OLD-DATE-OF-BIRTH-REJECTED: no stakeholder is added
- BE-WIZ-SH-IDNUM-03-INVALID-ID-NUMBER-REJECTED: a message for 12@#$

## Evidence
Screenshot taken by the run at the point of failure (BE-WIZ-AS-DOB-05-IMPLAUSIBLE-OLD-DATE-OF-BIRTH-REJECTED): `evidence/KI-BE-004-wiz-as-dob-05-implausible-old-date-of-birth-rejected.png`

![KI-BE-004](evidence/KI-BE-004-wiz-as-dob-05-implausible-old-date-of-birth-rejected.png)
