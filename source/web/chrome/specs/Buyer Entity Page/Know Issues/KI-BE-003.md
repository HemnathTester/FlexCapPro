# KI-BE-003 — Script text typed in Business Name or Address Lines is kept as typed

- **Severity:** Low
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Onboarding wizard > Business Info
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-22, Buyer "MILTON BUYERS DUBAI" (one entity)
- **Automated scripts (tagged @known-defect):** `BE-WIZ-BIZ-ADDR1-03-SCRIPT-IN-ADDRESS-LINE-1-INERT.spec.ts`, `BE-WIZ-BIZ-ADDR2-03-SCRIPT-IN-ADDRESS-LINE-2-INERT.spec.ts`, `BE-WIZ-BIZ-NAME-03-SCRIPT-IN-BUSINESS-NAME-INERT.spec.ts`

## Steps to reproduce
Type <script>alert(1)</script> into Business Name, Address Line 1 or Address Line 2.

## Expected result
The text is stripped or rejected with a message.

## Actual result
The box keeps the text and no message is shown (it is not executed, but it is stored as typed).

## Impact
Not an executable XSS on screen; recorded as an input-hygiene gap.

## What the run recorded
- BE-WIZ-BIZ-ADDR1-03-SCRIPT-IN-ADDRESS-LINE-1-INERT: the script text must be stripped or rejected (field shows "<script>alert(1)</script>", message "")
- BE-WIZ-BIZ-ADDR2-03-SCRIPT-IN-ADDRESS-LINE-2-INERT: the script text must be stripped or rejected (field shows "<script>alert(1)</script>", message "")
- BE-WIZ-BIZ-NAME-03-SCRIPT-IN-BUSINESS-NAME-INERT: the script text must be stripped or rejected (field shows "<script>alert(1)</script>", message "")

## Evidence
Screenshot taken by the run at the point of failure (BE-WIZ-BIZ-ADDR1-03-SCRIPT-IN-ADDRESS-LINE-1-INERT): `evidence/KI-BE-003-wiz-biz-addr1-03-script-in-address-line-1-inert.png`

![KI-BE-003](evidence/KI-BE-003-wiz-biz-addr1-03-script-in-address-line-1-inert.png)
