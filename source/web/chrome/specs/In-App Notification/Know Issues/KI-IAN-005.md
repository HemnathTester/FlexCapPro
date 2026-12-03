# KI-IAN-005 — A new notification that arrives while the page is open is added at the BOTTOM of the list, not the top

- **Severity:** Medium
- **Status:** Open (captured only; not raised with the dev team yet, standing owner decision)
- **Area:** Notification panel
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-11-04, Buyer "MILTON BUYERS DUBAI" / Supplier "PRODUBAI AIRLINES"
- **Related manual test case:** TC_IAN_054, TC_IAN_059
- **Automated script:** `IAN-POLL-02-NEW-NOTIFICATION-APPEARS-IN-THE-OPEN-PANEL.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Open the bell (3 notifications listed).
2. Let a new notification arrive (the list is refreshed every 12 seconds).

## Expected result
The new notification appears first (newest first, manual TC_IAN_054) without a page refresh.

## Actual result
The badge goes up, but the new notification is listed after the older ones. After a page refresh it is first.

## Impact
The most recent event is the hardest one to find until the user refreshes. Code level: the refresh appends unseen ids to the end of the list and never sorts.

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-IAN-005-ian-poll-02-new-notification-appears-in-the-open-panel.png`

![KI-IAN-005](evidence/KI-IAN-005-ian-poll-02-new-notification-appears-in-the-open-panel.png)
