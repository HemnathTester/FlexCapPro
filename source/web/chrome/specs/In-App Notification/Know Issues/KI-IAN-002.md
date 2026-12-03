# KI-IAN-002 — Clicking a notification only marks it read; it does not open the invoice, KYC record or ticket it is about

- **Severity:** Medium
- **Status:** Open (captured only; not raised with the dev team yet, standing owner decision)
- **Area:** Notification panel
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-11-04, Buyer "MILTON BUYERS DUBAI" / Supplier "PRODUBAI AIRLINES"
- **Related manual test case:** TC_IAN_056
- **Automated script:** `IAN-READ-13-CLICKING-A-NOTIFICATION-OPENS-ITS-RECORD.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Sign in as the Buyer and open the bell.
2. Click a notification such as "PRODUBAI AIRLINES has raised invoice ... to MILTON BUYERS ...".

## Expected result
The user is taken to the record the notification is about (manual TC_IAN_056).

## Actual result
The notification turns read and the page stays where it was (Dashboard). Nothing navigates anywhere.

## Impact
The user has to find the invoice or request by hand. Code level: the click handler only calls "mark as read"; the notification data carries no record id or link, so a deep link is not possible without a back-end change as well.

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-IAN-002-ian-read-13-clicking-a-notification-opens-its-record.png`

![KI-IAN-002](evidence/KI-IAN-002-ian-read-13-clicking-a-notification-opens-its-record.png)
