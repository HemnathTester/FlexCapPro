# KI-BR-012 — The scheduled e-mail has no generated time and does not carry the typed Message

- **Severity:** High
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Scheduled e-mail
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, Buyer MILTON BUYERS DUBAI, found 2026-10-16
- **Related manual test case:** TC_EMAIL_02
- **Automated script:** `BR-MAIL-02-MAIL-CONTAINS-NAME-DATE-MESSAGE-AND-ATTACHMENT.spec.ts` (tagged @known-defect, not executed)

## Steps to reproduce
1. Schedule a report a few minutes ahead with a Message and the PDF format.
2. Open the mail in the buyer inbox (yopmail miltonbuyers).

## Expected result
The mail shows the Report Name, the generated date and time, the typed Message and the attachment.

## Actual result
The mail shows the Report Name, the date and the PDF, but NOT the time and NOT the typed Message.

## Impact
The Message the buyer wrote never reaches the recipient. **Status of the script: NOT EXECUTED.** Found by reading the real e-mail on 2026-10-16; on 2026-10-17 yopmail started showing a Cloudflare "Verify you are human" check, so the script cannot be re-run in automation (the check is not bypassed). Re-verify by hand after any fix.

## Evidence
No screenshot: found by reading the real e-mail in yopmail; see the status note above.
