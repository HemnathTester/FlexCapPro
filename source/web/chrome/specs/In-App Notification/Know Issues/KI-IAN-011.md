# KI-IAN-011 — After a failed background refresh the bell stops updating

- **Severity:** Medium
- **Status:** Open (captured only; not raised with the dev team yet, standing owner decision)
- **Area:** Notification refresh
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-11-04, Buyer "MILTON BUYERS DUBAI" / Supplier "PRODUBAI AIRLINES"
- **Related manual test case:** TC_IAN_059 (resilience)
- **Automated script:** `IAN-POLL-04-LIST-RECOVERS-AFTER-AN-ERROR.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Open the Dashboard. Let the notification list fail twice (HTTP 500) and then answer normally.
2. Wait up to 60 seconds.

## Expected result
The next good answer fills the badge (the refresh keeps trying).

## Actual result
The badge stays empty for the whole minute although good answers were available; a page refresh is needed.

## Impact
One server hiccup silently ends live notifications for that browser tab until the user refreshes (and after a refresh away from the Dashboard the bell is gone, see KI-IAN-001).

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-IAN-011-ian-poll-04-list-recovers-after-an-error.png`

![KI-IAN-011](evidence/KI-IAN-011-ian-poll-04-list-recovers-after-an-error.png)
