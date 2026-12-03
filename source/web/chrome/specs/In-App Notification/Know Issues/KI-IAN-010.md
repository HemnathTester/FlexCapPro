# KI-IAN-010 — A user with no notifications sees an empty panel; "No Notifications Found" is not shown

- **Severity:** Low
- **Status:** Open (captured only; not raised with the dev team yet, standing owner decision)
- **Area:** Notification panel
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-11-04, Buyer "MILTON BUYERS DUBAI" / Supplier "PRODUBAI AIRLINES"
- **Related manual test case:** extra (page-level review)
- **Automated script:** `IAN-PANEL-01-EMPTY-STATE-SAYS-NO-NOTIFICATIONS-FOUND.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Sign in with an entity that has no notifications (for example Buyer "Milton Buyers - Sydney") and open the bell.

## Expected result
The panel says "No Notifications Found".

## Actual result
The panel shows only the title and the All / Unread pills, with nothing below. The message appears only after the user clicks the "All" pill.

## Impact
The user cannot tell whether the list is empty or still loading.

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-IAN-010-ian-panel-01-empty-state-says-no-notifications-found.png`

![KI-IAN-010](evidence/KI-IAN-010-ian-panel-01-empty-state-says-no-notifications-found.png)
