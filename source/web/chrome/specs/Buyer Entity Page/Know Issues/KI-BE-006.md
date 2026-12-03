# KI-BE-006 — Accented names are altered or truncated (José Müller)

- **Severity:** Low
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Onboarding wizard > Admin / Signatory / Stakeholder name
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-22, Buyer "MILTON BUYERS DUBAI" (one entity)
- **Automated scripts (tagged @known-defect):** `BE-WIZ-ADMIN-NAME-05-NAME-WITH-ACCENT-APOSTROPHE-HYPHEN-KEPT.spec.ts`, `BE-WIZ-AS-NAME-06-NAME-WITH-ACCENT-APOSTROPHE-HYPHEN-KEPT.spec.ts`, `BE-WIZ-SH-NAME-06-NAME-WITH-ACCENT-APOSTROPHE-HYPHEN-KEPT.spec.ts`

## Steps to reproduce
Type José Müller into the name box.

## Expected result
The name stays as typed or is refused with a message.

## Actual result
Accented letters are removed or changed without a message.

## Impact
Real names with accents, apostrophes and hyphens cannot be entered as written.

## What the run recorded
- BE-WIZ-ADMIN-NAME-05-NAME-WITH-ACCENT-APOSTROPHE-HYPHEN-KEPT: "José Müller" must stay as typed or be refused with a message (the box now shows "Jos Mller")
- BE-WIZ-AS-NAME-06-NAME-WITH-ACCENT-APOSTROPHE-HYPHEN-KEPT: "José Müller" must stay as typed or be refused with a message (the box now shows "Jos Mller")
- BE-WIZ-SH-NAME-06-NAME-WITH-ACCENT-APOSTROPHE-HYPHEN-KEPT: "José Müller" must stay as typed or be refused with a message (the box now shows "Jos Mller")

## Evidence
Screenshot taken by the run at the point of failure (BE-WIZ-ADMIN-NAME-05-NAME-WITH-ACCENT-APOSTROPHE-HYPHEN-KEPT): `evidence/KI-BE-006-wiz-admin-name-05-name-with-accent-apostrophe-hyphen-kept.png`

![KI-BE-006](evidence/KI-BE-006-wiz-admin-name-05-name-with-accent-apostrophe-hyphen-kept.png)
