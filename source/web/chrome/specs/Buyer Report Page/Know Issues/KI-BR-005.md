# KI-BR-005 — Report Name and Message have no length limit

- **Severity:** Medium
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Create Schedule Report pop-up > Report Name and Message
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, Buyer MILTON BUYERS DUBAI, found 2026-10-16
- **Related manual test case:** TC_SCHED_NAME_03, TC_SCHED_MSG_03
- **Automated script:** `BR-NAME-03-A-VERY-LONG-REPORT-NAME-IS-LIMITED.spec.ts`, `BR-MSG-03-A-LONG-OR-SCRIPT-MESSAGE-IS-LIMITED-AND-CLEANED.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Open the Schedule pop-up.
2. Paste 300 characters in Report Name and 1000 characters in Message.
3. Press Schedule Report and read the request that is sent.

## Expected result
The text is cut at a maximum or refused with a message.

## Actual result
Both boxes accept it and the full text is sent. (The Save Report box on the Invoice Master does stop at 50 characters, so a limit is already known for the report name.)

## Impact
Very long names and messages reach the database and the e-mail subject.

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-BR-005-name-03-a-very-long-report-name-is-limited.png`

![KI-BR-005](evidence/KI-BR-005-name-03-a-very-long-report-name-is-limited.png)
