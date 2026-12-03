# In-App Notification — End-to-End User Scenarios

Plain-language journeys for a reviewer who has no scripts open. Each approach names the automated scenarios that cover it (IDs in `In-App-Notification-TestCases.md`).
Everything starts the same way: the Buyer or the Supplier signs in with email and password, types the one-time code, picks the entity and lands on the Dashboard. The bell is at the top right of every page.
Nothing here changes UAT data: reading a notification is answered locally, and the real-data journeys only look at what earlier real events left behind.

## Approach 1 — "Is there anything new for me?"
The Buyer looks at the bell. A number on it shows how many notifications are unread (the plain number up to 99, "99+" above, nothing when everything is read). The same number appears on every page reached from the left menu.
Covered by: IAN-BELL-01, IAN-BELL-02, IAN-BADGE-01..07, IAN-BADGE-09, IAN-PAGE-B01..B06, IAN-PAGE-S01..S06, IAN-MOB-01.
Known issue: after a refresh on any page other than the Dashboard the bell is gone (KI-IAN-001: IAN-PAGE-B07, B08, S07, S08).

## Approach 2 — "Show me what happened, newest first"
The Buyer opens the bell. A panel lists the notifications, newest first, unread ones highlighted with a green dot. Long texts wrap, odd characters (Arabic, accents, emoji, HTML) show exactly as sent, and a long list scrolls inside the panel.
Covered by: IAN-BELL-04, IAN-PANEL-02..09, IAN-PANEL-12, IAN-DATA-20, IAN-DATA-21, IAN-E2E-03.
Known issues: with no notifications the panel is blank instead of saying "No Notifications Found" (KI-IAN-010); a second click on the bell does not close the panel (KI-IAN-009).

## Approach 3 — "I have read this one"
The Buyer clicks a notification: its dot disappears and the number on the bell drops by one. Clicking a read one changes nothing; a double click counts once; if the server fails the notification stays unread. After a refresh the read state is kept.
Covered by: IAN-READ-01, IAN-READ-02, IAN-READ-06, IAN-READ-07, IAN-READ-11, IAN-READ-14, IAN-READ-15.
Known issue: clicking a notification does not open the invoice or record it is about (KI-IAN-002: IAN-READ-13).

## Approach 4 — "Clear them all" and "only the unread"
The Buyer presses "Mark All as Read": every dot goes, the number disappears and it stays that way after a refresh. The Unread pill shows only the unread notifications and All brings the others back.
Covered by: IAN-READ-03, IAN-READ-04, IAN-READ-05, IAN-READ-08, IAN-READ-09, IAN-READ-12, IAN-E2E-01.
Known issue: the next background refresh puts the read notifications back under Unread (KI-IAN-004: IAN-READ-10).

## Approach 5 — "Something new arrived while I was working"
The page asks for the list every 12 seconds. The number on the bell goes up by itself, also when the Buyer is on another page, and the same list coming back again never makes duplicates. If the server hiccups the page keeps working.
Covered by: IAN-BADGE-08, IAN-POLL-01, IAN-POLL-03, IAN-POLL-05, IAN-POLL-06, IAN-PANEL-09, IAN-PAGE-B11, IAN-PAGE-B12.
Known issues: the new notification is added at the bottom of the open list (KI-IAN-005: IAN-POLL-02); after two failed refreshes the bell stops updating (KI-IAN-011: IAN-POLL-04).

## Approach 6 — "The Supplier raises an invoice and the Buyer pays it"
For every invoice the Supplier raised, both the Supplier ("has sent invoice ...") and the Buyer ("has raised invoice ... Please complete payment before the threshold date") are told. The Buyer gets due reminders, and none after the invoice is fully paid. When the Buyer pays, both are told with the same invoice and amount (and the remaining balance for a part payment). A failed card attempt tells the Buyer why, and a retry gives one failure and then one "paid" notification. Every invoice is announced before it is reported paid.
Covered by: IAN-DATA-01..04, IAN-DATA-10..14, IAN-DATA-26, IAN-E2E-04.
Known issues: older amounts are written in different formats (KI-IAN-007: IAN-DATA-27); a reminder for an overdue invoice says "due in -30 day(s)" (KI-IAN-008: IAN-DATA-28).

## Approach 7 — "The Buyer rejects, the Supplier answers, the Supplier withdraws"
A rejection request tells the Supplier to review and respond and tells the Buyer the request was submitted, with the same reason. A dispute tells both. A rejected invoice and a withdrawn invoice (no longer due) tell both. An offline payment tells the Supplier.
Covered by: IAN-DATA-05..09.

## Approach 8 — "I added a supplier"
The Buyer adds a supplier and gets "You added ... as a supplier, now mapped to MILTON BUYERS."; the Supplier-side wording is never shown to the Buyer. The Supplier also receives a daily reminder that a document is pending signature, counting up one day at a time.
Covered by: IAN-DATA-15, IAN-DATA-17, IAN-DATA-18, IAN-DATA-19.
Known issue: four such notifications say "You added N/A as a supplier" (KI-IAN-006: IAN-DATA-16).

## Approach 9 — "Whose notifications are these?"
A Buyer only gets Buyer-addressed notifications and a Supplier only Supplier-addressed ones. Every notification in a list belongs to one user and one entity, no text shows undefined / NaN / null, the counts add up, and neither account can read the other's list when asking for it directly. Switching to an entity with no notifications (Buyer Sydney) empties the bell.
Covered by: IAN-SEG-01..05, IAN-PANEL-10, IAN-PANEL-11, IAN-DATA-22..25, IAN-ENT-01..03.

## Approach 10 — "Events that need the Back Office" (not executed)
KYC approved / rejected / resubmission / on hold, PSP approvals, relationship manager changes, ticket status changes, scheduled reports, reinstated invoices, document expiry thresholds and admin scoping all start from a Back Office or admin action. They are written as placeholders with the reason in `Not Executed/` and will run once a Back Office login (and a way to trigger them) is available.
Covered by: IAN-NE-001..064 (41 placeholders).
