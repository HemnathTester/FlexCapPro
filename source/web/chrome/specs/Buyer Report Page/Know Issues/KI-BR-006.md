# KI-BR-006 — Script text in Report Name and Message is sent exactly as typed

- **Severity:** Medium
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Create Schedule Report pop-up > Report Name and Message
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, Buyer MILTON BUYERS DUBAI, found 2026-10-16
- **Related manual test case:** TC_SCHED_NAME_04, TC_SCHED_MSG_03
- **Automated script:** `BR-NAME-04-SCRIPT-IN-THE-REPORT-NAME-IS-NOT-STORED-OR-RUN.spec.ts`, `BR-MSG-03-A-LONG-OR-SCRIPT-MESSAGE-IS-LIMITED-AND-CLEANED.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Open the Schedule pop-up.
2. Type `<script>alert(123)</script>` as Report Name and in Message.
3. Press Schedule Report and read the request.

## Expected result
The text is cleaned or refused, so no script text is stored.

## Actual result
The payload is sent and stored as typed. The page itself shows saved-report names as plain text (BR-LIST-07 passes: nothing runs), but three saved reports named `<script>alert(123)</script>` already exist on this account.

## Impact
Stored script text can run in any place that later shows the name without escaping (for example the scheduled e-mail). Needs a security review.

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-BR-006-name-04-script-in-the-report-name-is-not-stored-or-run.png`

![KI-BR-006](evidence/KI-BR-006-name-04-script-in-the-report-name-is-not-stored-or-run.png)
