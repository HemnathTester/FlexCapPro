# KI-IAN-004 — The Unread filter is undone by the next background refresh: read notifications reappear

- **Severity:** Medium
- **Status:** Open (captured only; not raised with the dev team yet, standing owner decision)
- **Area:** Notification panel
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-11-04, Buyer "MILTON BUYERS DUBAI" / Supplier "PRODUBAI AIRLINES"
- **Related manual test case:** extra (page-level review)
- **Automated script:** `IAN-READ-10-UNREAD-FILTER-SURVIVES-THE-NEXT-POLL.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Open the bell with some read and some unread notifications and click "Unread": only the unread ones are listed.
2. Wait about 15 seconds (the list refreshes every 12 seconds).

## Expected result
Unread still lists only the unread notifications.

## Actual result
The read notifications are added back to the list while the Unread pill is still highlighted.

## Impact
The filter cannot be trusted for more than a few seconds. Code level: the Unread filter deletes the read items from the list in memory and the next refresh adds every item that is missing.

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-IAN-004-ian-read-10-unread-filter-survives-the-next-poll.png`

![KI-IAN-004](evidence/KI-IAN-004-ian-read-10-unread-filter-survives-the-next-poll.png)
