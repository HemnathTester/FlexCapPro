# KI-SE-028 — Script text typed in Business Name, Address Lines or Nature of Business is kept as typed

- **Severity:** Low
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Onboarding wizard > Business Info
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, confirmed 2026-10-22, Supplier "PRODUBAI AIRLINES - Dubai"
- **Automated scripts (tagged @known-defect):** `SE-WIZ-BANK-BRANCH-03-SCRIPT-IN-BANK-BRANCH-INERT.spec.ts`, `SE-WIZ-BIZ-ADDR1-03-SCRIPT-IN-ADDRESS-LINE-1-INERT.spec.ts`, `SE-WIZ-BIZ-ADDR2-03-SCRIPT-IN-ADDRESS-LINE-2-INERT.spec.ts`, `SE-WIZ-BIZ-NAME-03-SCRIPT-IN-BUSINESS-NAME-INERT.spec.ts`, `SE-WIZ-BIZ-NATURE-03-SCRIPT-IN-NATURE-OF-BUSINESS-INERT.spec.ts`

## Steps to reproduce
Type <script>alert(1)</script> into the box.

## Expected result
The text is stripped or rejected with a message.

## Actual result
The box keeps the text and no message is shown (it is not run on screen, but it is stored as typed).

## Impact
An input-hygiene gap. Same defect as KI-BE-003.

## What the run recorded
- SE-WIZ-BANK-BRANCH: the script text must be stripped or rejected (field shows "<script>alert(1)</script>", message "")
- SE-WIZ-BIZ-ADDR1: the script text must be stripped or rejected (field shows "<script>alert(1)</script>", message "")
- SE-WIZ-BIZ-ADDR2: the script text must be stripped or rejected (field shows "<script>alert(1)</script>", message "")
- SE-WIZ-BIZ-NAME: the script text must be stripped or rejected (field shows "<script>alert(1)</script>", message "")
- SE-WIZ-BIZ-NATURE: the script text must be stripped or rejected (field shows "<script>alert(1)</script>", message "")

## Evidence
Screenshot taken by the run at the point of failure (SE-WIZ-BANK-BRANCH): `evidence/KI-SE-028-wiz-bank-branch-03-script-in-bank-branch-inert.png`

![KI-SE-028](evidence/KI-SE-028-wiz-bank-branch-03-script-in-bank-branch-inert.png)
