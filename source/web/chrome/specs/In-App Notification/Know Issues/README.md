# Know Issues — In-App Notification

Defects and observations found while building and running the In-App Notification suite on UAT (2026-11-03 to 2026-11-04, Chrome, Buyer MILTON BUYERS DUBAI and Supplier PRODUBAI AIRLINES).
Each issue has its own file, a screenshot taken by the run, the manual test case it relates to and the automated script that reproduces it.
The scripts for these issues are tagged `@known-defect`: they assert the CORRECT behaviour, so they fail until the issue is fixed (and are reported separately, not as new regressions).
IDs use the prefix `KI-IAN-`. **These issues are NOT raised with the development team yet (standing owner decision): they are only captured here and will be raised together once all the modules are finished.**
When an issue is fixed, remove the tag from the script and the "(known defect)" note in the scenario catalog, and set the issue status to Closed here.
Code-level notes come from reading the portal's front-end code (header component and the notification service); the back end was not available.

| ID | Issue | Severity | Area | Script(s) | Status |
|---|---|---|---|---|---|
| [KI-IAN-001](KI-IAN-001.md) | The notification bell disappears after the page is refreshed on any page except the Dashboard | High | Header bell, all pages | IAN-PAGE-B07, IAN-PAGE-B08, IAN-PAGE-S07, IAN-PAGE-S08 | Open |
| [KI-IAN-002](KI-IAN-002.md) | Clicking a notification only marks it read; it does not open the invoice, KYC record or ticket it is about | Medium | Notification panel | IAN-READ-13 | Open |
| [KI-IAN-003](KI-IAN-003.md) | "Load More" stays visible on the last page and asks for a page that does not exist | Low | Notification panel | IAN-PANEL-15 | Open |
| [KI-IAN-004](KI-IAN-004.md) | The Unread filter is undone by the next background refresh: read notifications reappear | Medium | Notification panel | IAN-READ-10 | Open |
| [KI-IAN-005](KI-IAN-005.md) | A new notification that arrives while the page is open is added at the BOTTOM of the list, not the top | Medium | Notification panel | IAN-POLL-02 | Open |
| [KI-IAN-006](KI-IAN-006.md) | "You added N/A as a supplier": the notification does not name the supplier | Medium | Add Supplier notification | IAN-DATA-16 | Open |
| [KI-IAN-007](KI-IAN-007.md) | Amounts in older notifications are not formatted like the newer ones (AED 1000.0, AED 10, AED 10000.00) | Low | Notification text | IAN-DATA-27 | Open |
| [KI-IAN-008](KI-IAN-008.md) | A due reminder for an overdue invoice says "is due in -30 day(s)" | Low | Invoice due reminder | IAN-DATA-28 | Open |
| [KI-IAN-009](KI-IAN-009.md) | Clicking the bell a second time does not close the notification panel | Low | Notification panel | IAN-BELL-06 | Open |
| [KI-IAN-010](KI-IAN-010.md) | A user with no notifications sees an empty panel; "No Notifications Found" is not shown | Low | Notification panel | IAN-PANEL-01 | Open |
| [KI-IAN-011](KI-IAN-011.md) | After a failed background refresh the bell stops updating | Medium | Notification refresh | IAN-POLL-04 | Open |

## Observations (not defects, no failing script)

- **OBS-IAN-001:** A failed card payment raises a notification for the Buyer only ("payment attempt of AED ... failed. Reason: ..."). The Supplier has no failed-payment notification at all. Manual TC_IAN_039 says "the Supplier notification reflects visibility of the failure" without saying what that is (script IAN-DATA-13 checks the Buyer side only).
- **OBS-IAN-002:** The "Mark All as Read" link is shown in the panel header at all times; the style rule meant to show it only when the three-dot icon is hovered has no effect (scripts IAN-READ-03/04 use the link).
- **OBS-IAN-003:** The Supplier entity PRODUBAI AIRLINES - Dubai (BPSP) has 69 unread notifications of one kind ("Document agreement_...docx ... is pending signature for N day(s)"), one per day for 70 days, none ever read. A reminder that repeats every day for two months is likely noise (script IAN-DATA-18 only checks the daily sequence). See also OQ-IAN-1.
- **OBS-IAN-004:** The server returns the whole notification history in one response (225 notifications for one Supplier entity, 229 for the Buyer) with no total-pages value, so the panel never pages (Load More is dormant, see KI-IAN-003) and the list will keep growing.
- **OBS-IAN-005:** Before the signed-in entity is known the page asks for the list of business 73 (a fixed fallback in the front-end code). It returns an empty list for the test users; scripts IAN-ENT-02/03 confirm that every request after the page has loaded carries the signed-in entity's own id.
- **OBS-IAN-006:** The supplier entity that raises invoices is not the one the Supplier's login opens first (PRODUBAI AIRLINES - Dubai BPSP opens first and holds only document reminders; the invoice history sits on the other entity). Data scripts therefore read the user's own entity with the most notifications.
- **OBS-IAN-007:** Isolation checks passed: a Buyer asking for the Supplier's entity list, and the reverse, receives none of the other account's notifications (IAN-SEG-04/05).

## Open questions for the business analyst

- **OQ-IAN-1:** Manual TC_IAN_041 expects a document expiry reminder at 3, 7, 10, 15, 20 and 30 days. The only document reminder on record is "pending signature for N day(s)", raised daily. Which events should remind, and when?
- **OQ-IAN-2:** Does a completed scheduled report raise an in-app notification at all (TC_IAN_051 remark)?
- **OQ-IAN-3:** What is the retention period of read notifications (TC_IAN_058)? The oldest notification on record (4 Sep 2026) is still listed.
- **OQ-IAN-4:** Is "all active administrators" platform wide or scoped to an entity / region (TC_IAN_064)? Which Back Office / admin account can be used to test the admin notifications?
- **OQ-IAN-5:** Who receives the "supplier added" notification besides the user who added it (TC_IAN_044 expects both the Buyer and the Supplier business)? Only the acting user's notification is visible to the test accounts.
