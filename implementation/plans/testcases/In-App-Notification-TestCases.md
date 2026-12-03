# In-App Notification — Test Cases

Module: **in-app-notification** (the bell, badge and notification panel in the header of the Buyer and the Supplier portal, and the notifications raised by invoice, payment and supplier events)
Criticality: **Standard** (informs users of money events: invoices raised, paid, failed, rejected; nothing here moves money)
Source of truth used: `knowledge/doc/Flexcap_Pro_Regression_Usermodule_Testcases 1.xlsx` tab "In_App Notification" (64 manual cases TC_IAN_001..064, all traced in the table at the end), the live UAT screens and API answers captured 2026-11-03/04 (locator map: `locator-maps/In-App-Notification-Elements.md`), the front-end code of the header and notification service, and a page-level review of every Buyer and Supplier page.
**Structure: one script per case** in `source/web/chrome/specs/In-App Notification/`.

Current state of the module (2026-11-04): **155 scripts**: 114 run, **41 are NOT EXECUTED** (`Not Executed/`). Latest result of the 114 that run: **100 pass, 14 fail and every one of those is an `@known-defect` script** (KI-IAN-001..011).
Type split: 68 Positive, 55 Negative, 32 Edge.
Run (three chunks, about 20 minutes in all with `WORKERS=3`): `npm run test -- --product=chrome --module="In-App Notification" --scenario="IAN-(DATA|SEG|E2E|NE)" --no-ask=true`, then the same with `"IAN-(BELL|BADGE|PANEL|ENT|MOB)"` and `"IAN-(READ|POLL|PAGE)"`. Accounts: Buyer and Supplier from `.env` (OTP 000000).
**Nothing changes UAT data.** The "mark as read" call is always answered locally (a read flag cannot be undone); the list is either answered locally (mocked scripts) or only read (data scripts). No invoice, payment or supplier is created.
Three kinds of script: **mocked** (the list the page receives is built by the script: exact badge / panel behaviour), **real data** (reads the notification history that the earlier real UAT events left on the two accounts: invoices raised, paid, failed and retried, withdrawn, rejected, disputed, offline-paid, supplier added, document reminders), and **Not Executed** (events that need a Back Office / admin login or a real irreversible action).

Regression set: IAN-E2E-01, IAN-E2E-02, IAN-E2E-03, IAN-E2E-04, IAN-BADGE-01, IAN-BADGE-02, IAN-READ-01, IAN-READ-03, IAN-DATA-01, IAN-DATA-10, IAN-SEG-01, IAN-SEG-02, IAN-SEG-04, IAN-SEG-05.

## Scripts

### TC-BADGE-01-BUYER-BADGE-MATCHES-THE-UNREAD-COUNT — The Buyer badge shows the unread count from the server (99+ above 99)
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-BADGE-01-BUYER-BADGE-MATCHES-THE-UNREAD-COUNT.spec.ts`
- Notes: Manual: TC_IAN_053.

### TC-BADGE-02-SUPPLIER-BADGE-MATCHES-THE-UNREAD-COUNT — The Supplier badge shows the unread count from the server (99+ above 99)
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-BADGE-02-SUPPLIER-BADGE-MATCHES-THE-UNREAD-COUNT.spec.ts`
- Notes: Manual: TC_IAN_053.

### TC-BADGE-03-NO-BADGE-WHEN-EVERYTHING-IS-READ — No badge number is shown when all notifications are read
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-BADGE-03-NO-BADGE-WHEN-EVERYTHING-IS-READ.spec.ts`
- Notes: Manual: extra.

### TC-BADGE-04-BADGE-SHOWS-ONE — One unread notification shows the number 1
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-BADGE-04-BADGE-SHOWS-ONE.spec.ts`
- Notes: Manual: TC_IAN_053.

### TC-BADGE-05-BADGE-SHOWS-99-AS-IS — Exactly 99 unread shows 99 (the upper limit of the plain number)
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-BADGE-05-BADGE-SHOWS-99-AS-IS.spec.ts`
- Notes: Manual: extra.

### TC-BADGE-06-BADGE-SHOWS-99-PLUS-AT-100 — 100 unread shows 99+
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-BADGE-06-BADGE-SHOWS-99-PLUS-AT-100.spec.ts`
- Notes: Manual: extra.

### TC-BADGE-07-BADGE-COUNTS-ONLY-UNREAD — 10 notifications of which 4 are read show 6
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-BADGE-07-BADGE-COUNTS-ONLY-UNREAD.spec.ts`
- Notes: Manual: extra.

### TC-BADGE-08-BADGE-INCREMENTS-WHEN-A-NEW-NOTIFICATION-ARRIVES — The badge goes from 3 to 4 when a new notification arrives, without a page refresh
- Priority: High
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-BADGE-08-BADGE-INCREMENTS-WHEN-A-NEW-NOTIFICATION-ARRIVES.spec.ts`
- Notes: Manual: TC_IAN_053, TC_IAN_059.

### TC-BADGE-09-ZERO-LIST-ZERO-COUNT-HAS-NO-BADGE — A Supplier with no notifications has no badge
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-BADGE-09-ZERO-LIST-ZERO-COUNT-HAS-NO-BADGE.spec.ts`
- Notes: Manual: extra.

### TC-BELL-01-BUYER-BELL-IS-SHOWN-ON-THE-DASHBOARD — The notification bell is shown in the header of the Buyer dashboard
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-BELL-01-BUYER-BELL-IS-SHOWN-ON-THE-DASHBOARD.spec.ts`
- Notes: Manual: TC_IAN_053 (precondition).

### TC-BELL-02-SUPPLIER-BELL-IS-SHOWN-ON-THE-DASHBOARD — The notification bell is shown in the header of the Supplier dashboard
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-BELL-02-SUPPLIER-BELL-IS-SHOWN-ON-THE-DASHBOARD.spec.ts`
- Notes: Manual: TC_IAN_053 (precondition).

### TC-BELL-03-NO-BELL-ON-THE-SIGN-IN-PAGE — The sign-in page (signed out) has no notification bell
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-BELL-03-NO-BELL-ON-THE-SIGN-IN-PAGE.spec.ts`
- Notes: Manual: extra.

### TC-BELL-04-PANEL-OPENS-WITH-HEADING-AND-FILTERS — Clicking the bell opens a panel titled Notifications with the All and Unread filters, All active
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-BELL-04-PANEL-OPENS-WITH-HEADING-AND-FILTERS.spec.ts`
- Notes: Manual: TC_IAN_054.

### TC-BELL-05-PANEL-CLOSES-ON-OUTSIDE-CLICK — The panel closes when the user clicks outside it
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-BELL-05-PANEL-CLOSES-ON-OUTSIDE-CLICK.spec.ts`
- Notes: Manual: extra.

### TC-BELL-06-BELL-CLICK-TOGGLES-THE-PANEL — Clicking the bell a second time closes the open panel
- Priority: Medium
- Type: Edge
- Result: FAIL on purpose (known defect KI-IAN-009: the script asserts the correct behaviour)
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-BELL-06-BELL-CLICK-TOGGLES-THE-PANEL.spec.ts`
- Notes: Manual: extra. Known defect KI-IAN-009 (Know Issues).

### TC-DATA-01-INVOICE-RAISED-NOTIFIES-SUPPLIER-AND-BUYER — Every invoice the Supplier raised for MILTON BUYERS produced a notification for the Supplier and one for the Buyer
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-DATA-01-INVOICE-RAISED-NOTIFIES-SUPPLIER-AND-BUYER.spec.ts`
- Notes: Manual: TC_IAN_019.

### TC-DATA-02-BUYER-INVOICE-NOTIFICATION-ASKS-FOR-PAYMENT-BEFORE-THRESHOLD — The Buyer's "invoice received" notification names the supplier, the amount, the dates and asks for payment before the threshold date
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-DATA-02-BUYER-INVOICE-NOTIFICATION-ASKS-FOR-PAYMENT-BEFORE-THRESHOLD.spec.ts`
- Notes: Manual: TC_IAN_021.

### TC-DATA-03-BUYER-GETS-INVOICE-DUE-REMINDERS — The Buyer receives invoice due / threshold reminders with the outstanding amount; the Supplier does not
- Priority: High
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-DATA-03-BUYER-GETS-INVOICE-DUE-REMINDERS.spec.ts`
- Notes: Manual: TC_IAN_023.

### TC-DATA-04-NO-REMINDER-AFTER-AN-INVOICE-IS-FULLY-PAID — No due reminder was raised for an invoice after it was fully paid
- Priority: High
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-DATA-04-NO-REMINDER-AFTER-AN-INVOICE-IS-FULLY-PAID.spec.ts`
- Notes: Manual: TC_IAN_024.

### TC-DATA-05-WITHDRAWN-INVOICE-NOTIFIES-SUPPLIER-AND-BUYER — Each invoice the Supplier withdrew produced a notification for the Supplier and for the Buyer ("no longer due")
- Priority: High
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-DATA-05-WITHDRAWN-INVOICE-NOTIFIES-SUPPLIER-AND-BUYER.spec.ts`
- Notes: Manual: TC_IAN_025.

### TC-DATA-06-REJECTION-REQUEST-NOTIFIES-SUPPLIER-AND-BUYER — A rejection request notifies the Supplier (review and respond) and the Buyer (request submitted), with the same reason
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-DATA-06-REJECTION-REQUEST-NOTIFIES-SUPPLIER-AND-BUYER.spec.ts`
- Notes: Manual: TC_IAN_027.

### TC-DATA-07-DISPUTE-NOTIFIES-SUPPLIER-AND-BUYER — Disputing a rejection request notifies the Supplier (confirmation) and the Buyer (the Supplier disputed their request)
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-DATA-07-DISPUTE-NOTIFIES-SUPPLIER-AND-BUYER.spec.ts`
- Notes: Manual: TC_IAN_029.

### TC-DATA-08-FINAL-REJECTION-NOTIFIES-SUPPLIER-AND-BUYER — A rejected invoice produced a notification for both the Supplier and the Buyer with the reason
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-DATA-08-FINAL-REJECTION-NOTIFIES-SUPPLIER-AND-BUYER.spec.ts`
- Notes: Manual: TC_IAN_031.

### TC-DATA-09-OFFLINE-PAYMENT-NOTIFIES-THE-SUPPLIER — A payment recorded offline produced a Supplier notification that says "offline" and shows the remaining balance
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-DATA-09-OFFLINE-PAYMENT-NOTIFIES-THE-SUPPLIER.spec.ts`
- Notes: Manual: TC_IAN_035.

### TC-DATA-10-PAYMENT-NOTIFIES-SUPPLIER-AND-BUYER-WITH-THE-SAME-AMOUNT — Every payment of MILTON BUYERS produced a Supplier and a Buyer notification for the same invoice and amount
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-DATA-10-PAYMENT-NOTIFIES-SUPPLIER-AND-BUYER-WITH-THE-SAME-AMOUNT.spec.ts`
- Notes: Manual: TC_IAN_037.

### TC-DATA-11-PARTIAL-PAYMENT-SHOWS-THE-REMAINING-BALANCE — A part payment notification shows the remaining balance and a full payment does not
- Priority: High
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-DATA-11-PARTIAL-PAYMENT-SHOWS-THE-REMAINING-BALANCE.spec.ts`
- Notes: Manual: TC_IAN_037.

### TC-DATA-12-FAILED-PAYMENT-RAISES-THE-FAILURE-NOTICE-NOT-A-PAID-NOTICE — A failed payment attempt raised a "payment attempt ... failed" notice and no "has paid" notice at that moment
- Priority: High
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-DATA-12-FAILED-PAYMENT-RAISES-THE-FAILURE-NOTICE-NOT-A-PAID-NOTICE.spec.ts`
- Notes: Manual: TC_IAN_038.

### TC-DATA-13-BUYER-IS-TOLD-WHY-THE-PAYMENT-FAILED — The Buyer's failed-payment notification gives the reason so the Buyer can retry
- Priority: High
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-DATA-13-BUYER-IS-TOLD-WHY-THE-PAYMENT-FAILED.spec.ts`
- Notes: Manual: TC_IAN_039.

### TC-DATA-14-RETRY-AFTER-A-FAILURE-GIVES-ONE-FAILED-AND-ONE-PAID — An invoice that failed and was then paid has exactly one failed notice followed by its paid notice, no duplicates
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-DATA-14-RETRY-AFTER-A-FAILURE-GIVES-ONE-FAILED-AND-ONE-PAID.spec.ts`
- Notes: Manual: TC_IAN_040.

### TC-DATA-15-SUPPLIER-ADDED-NOTIFIES-THE-BUYER-USER — Adding a supplier raised a "You added ... as a supplier, now mapped to ..." notification for the user who added it
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-DATA-15-SUPPLIER-ADDED-NOTIFIES-THE-BUYER-USER.spec.ts`
- Notes: Manual: TC_IAN_044.

### TC-DATA-16-SUPPLIER-ADDED-NOTIFICATION-NAMES-THE-SUPPLIER — The "supplier added" notification names the supplier (never "N/A")
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect KI-IAN-006: the script asserts the correct behaviour)
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-DATA-16-SUPPLIER-ADDED-NOTIFICATION-NAMES-THE-SUPPLIER.spec.ts`
- Notes: Manual: TC_IAN_044. Known defect KI-IAN-006 (Know Issues).

### TC-DATA-17-SUPPLIER-SIDE-OF-AN-ADDED-SUPPLIER-IS-NOT-VISIBLE-TO-THE-BUYER — The Supplier-side confirmation for a new buyer-supplier mapping is not shown to the Buyer user
- Priority: High
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-DATA-17-SUPPLIER-SIDE-OF-AN-ADDED-SUPPLIER-IS-NOT-VISIBLE-TO-THE-BUYER.spec.ts`
- Notes: Manual: TC_IAN_044.

### TC-DATA-18-DOCUMENT-REMINDER-IS-ONE-PER-DAY-AND-COUNTS-UP — The Supplier's document reminder is raised once a day and the "pending for N day(s)" number rises by one each day
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-DATA-18-DOCUMENT-REMINDER-IS-ONE-PER-DAY-AND-COUNTS-UP.spec.ts`
- Notes: Manual: TC_IAN_041.

### TC-DATA-19-DOCUMENT-REMINDER-NAMES-THE-DOCUMENT-AND-BUSINESS — The document reminder names the document and the business it is about
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-DATA-19-DOCUMENT-REMINDER-NAMES-THE-DOCUMENT-AND-BUSINESS.spec.ts`
- Notes: Manual: TC_IAN_041.

### TC-DATA-20-BUYER-LIST-IS-NEWEST-FIRST — The Buyer list from the server is ordered newest first
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-DATA-20-BUYER-LIST-IS-NEWEST-FIRST.spec.ts`
- Notes: Manual: TC_IAN_054.

### TC-DATA-21-SUPPLIER-LIST-IS-NEWEST-FIRST — The Supplier list from the server is ordered newest first
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-DATA-21-SUPPLIER-LIST-IS-NEWEST-FIRST.spec.ts`
- Notes: Manual: TC_IAN_054.

### TC-DATA-22-BUYER-COUNTS-ADD-UP — The Buyer total, unread and read counts agree with the notifications returned
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-DATA-22-BUYER-COUNTS-ADD-UP.spec.ts`
- Notes: Manual: TC_IAN_053.

### TC-DATA-23-SUPPLIER-COUNTS-ADD-UP — The Supplier total, unread and read counts agree with the notifications returned
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-DATA-23-SUPPLIER-COUNTS-ADD-UP.spec.ts`
- Notes: Manual: TC_IAN_053.

### TC-DATA-24-BUYER-NOTIFICATIONS-ARE-WELL-FORMED-AND-UNIQUE — Every Buyer notification has an id, message, date, read flag, user and entity, and no id repeats
- Priority: High
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-DATA-24-BUYER-NOTIFICATIONS-ARE-WELL-FORMED-AND-UNIQUE.spec.ts`
- Notes: Manual: TC_IAN_062.

### TC-DATA-25-SUPPLIER-NOTIFICATIONS-ARE-WELL-FORMED-AND-UNIQUE — Every Supplier notification has an id, message, date, read flag, user and entity, and no id repeats
- Priority: High
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-DATA-25-SUPPLIER-NOTIFICATIONS-ARE-WELL-FORMED-AND-UNIQUE.spec.ts`
- Notes: Manual: TC_IAN_062.

### TC-DATA-26-AMOUNTS-IN-RECENT-NOTIFICATIONS-USE-TWO-DECIMALS-AND-THOUSANDS-SEPARATORS — Amounts in notifications raised since 31 Oct 2026 are written like AED 2,625.00
- Priority: High
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-DATA-26-AMOUNTS-IN-RECENT-NOTIFICATIONS-USE-TWO-DECIMALS-AND-THOUSANDS-SEPARATORS.spec.ts`
- Notes: Manual: TC_IAN_062.

### TC-DATA-27-OLDER-AMOUNTS-ARE-WRITTEN-IN-THE-SAME-FORMAT — Every amount in every notification is written like AED 1,234.00 (older notifications too)
- Priority: High
- Type: Edge
- Result: FAIL on purpose (known defect KI-IAN-007: the script asserts the correct behaviour)
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-DATA-27-OLDER-AMOUNTS-ARE-WRITTEN-IN-THE-SAME-FORMAT.spec.ts`
- Notes: Manual: TC_IAN_062. Known defect KI-IAN-007 (Know Issues).

### TC-DATA-28-REMINDER-NEVER-SAYS-A-NEGATIVE-NUMBER-OF-DAYS — An overdue-invoice reminder never reads "due in -N day(s)"
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect KI-IAN-008: the script asserts the correct behaviour)
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-DATA-28-REMINDER-NEVER-SAYS-A-NEGATIVE-NUMBER-OF-DAYS.spec.ts`
- Notes: Manual: TC_IAN_023, TC_IAN_062. Known defect KI-IAN-008 (Know Issues).

### TC-E2E-01-BUYER-READS-FILTERS-AND-CLEARS-NOTIFICATIONS — A Buyer sees the badge, filters Unread, reads one, marks the rest read and the state survives a refresh
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-E2E-01-BUYER-READS-FILTERS-AND-CLEARS-NOTIFICATIONS.spec.ts`
- Notes: Manual: TC_IAN_053, TC_IAN_054, TC_IAN_055, TC_IAN_057 (regression journey).

### TC-E2E-02-SUPPLIER-WORKS-THE-BELL-ACROSS-PAGES — A Supplier reads a notification on the Dashboard and sees the lower badge on the Invoice and Reports pages
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-E2E-02-SUPPLIER-WORKS-THE-BELL-ACROSS-PAGES.spec.ts`
- Notes: Manual: TC_IAN_053, TC_IAN_055 (regression journey).

### TC-E2E-03-REAL-BUYER-PANEL-MATCHES-THE-SERVER — The real Buyer panel lists what the server sent, with the same unread count in the badge, the dots and the Unread filter
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-E2E-03-REAL-BUYER-PANEL-MATCHES-THE-SERVER.spec.ts`
- Notes: Manual: TC_IAN_053, TC_IAN_054 (regression journey on the REAL Buyer list; read only, mark-as-read is answered locally).

### TC-E2E-04-INVOICE-LIFECYCLE-NOTIFICATIONS-COME-IN-ORDER — For every paid invoice the Buyer was told about it being raised BEFORE being told it was paid, and the Supplier likewise
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-E2E-04-INVOICE-LIFECYCLE-NOTIFICATIONS-COME-IN-ORDER.spec.ts`
- Notes: Manual: TC_IAN_019, TC_IAN_021, TC_IAN_037 (regression journey).

### TC-ENT-01-CHANGING-ENTITY-SHOWS-THAT-ENTITYS-NOTIFICATIONS — After switching to another entity the bell shows that entity's own notifications (none for Sydney)
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-ENT-01-CHANGING-ENTITY-SHOWS-THAT-ENTITYS-NOTIFICATIONS.spec.ts`
- Notes: Manual: TC_IAN_061.

### TC-ENT-02-LIST-IS-REQUESTED-FOR-THE-SIGNED-IN-ENTITY-ONLY — Every notification request carries the id of the signed-in entity and no other
- Priority: High
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-ENT-02-LIST-IS-REQUESTED-FOR-THE-SIGNED-IN-ENTITY-ONLY.spec.ts`
- Notes: Manual: TC_IAN_061.

### TC-ENT-03-SUPPLIER-LIST-IS-REQUESTED-FOR-THE-SIGNED-IN-ENTITY-ONLY — Every Supplier notification request carries the id of the signed-in entity and no other
- Priority: High
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-ENT-03-SUPPLIER-LIST-IS-REQUESTED-FOR-THE-SIGNED-IN-ENTITY-ONLY.spec.ts`
- Notes: Manual: TC_IAN_061.

### TC-MOB-01-BELL-IS-SHOWN-ON-A-PHONE-SCREEN — On a phone-size screen the bell is still shown with its badge
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-MOB-01-BELL-IS-SHOWN-ON-A-PHONE-SCREEN.spec.ts`
- Notes: Manual: page-wise.

### TC-MOB-02-PANEL-FITS-A-PHONE-SCREEN — On a phone-size screen the notification panel fits inside the screen
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-MOB-02-PANEL-FITS-A-PHONE-SCREEN.spec.ts`
- Notes: Manual: page-wise.

### TC-NE-001-ONBOARDING-SUBMITTED-NOTIFIES-REVIEW-TEAM — Completing onboarding raises a notification for the Back Office / KYC review team
- Priority: High
- Type: Positive
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/In-App Notification/Not Executed/IAN-NE-001-ONBOARDING-SUBMITTED-NOTIFIES-REVIEW-TEAM.spec.ts`
- Notes: Manual: TC_IAN_001. Blocked: needs a Back Office / admin login, which is not in .env (only the Buyer and Supplier test accounts exist). The recipient (Back Office) is also not visible to the Buyer/Supplier test accounts. Recipient not specified by Dev (manual remark).

### TC-NE-002-INVALID-ONBOARDING-RAISES-NO-NOTIFICATION — An onboarding submission that fails validation raises no notification
- Priority: High
- Type: Negative
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/In-App Notification/Not Executed/IAN-NE-002-INVALID-ONBOARDING-RAISES-NO-NOTIFICATION.spec.ts`
- Notes: Manual: TC_IAN_002. Blocked: the notification goes to the Back Office team, so "no notification" cannot be observed with the test accounts. The wizard blocking the submit is covered in the Supplier / Buyer Entity modules.

### TC-NE-003-KYC-APPROVED-NOTIFIES-THE-SUBMITTER — Back Office approving a KYC raises a notification for the submitting Buyer/Supplier
- Priority: High
- Type: Positive
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/In-App Notification/Not Executed/IAN-NE-003-KYC-APPROVED-NOTIFIES-THE-SUBMITTER.spec.ts`
- Notes: Manual: TC_IAN_003. Blocked: needs a Back Office / admin login, which is not in .env (only the Buyer and Supplier test accounts exist).

### TC-NE-004-KYC-SAVE-WITHOUT-STATUS-CHANGE-RAISES-NOTHING — Saving an approved KYC without a status change raises no duplicate notification
- Priority: Medium
- Type: Negative
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/In-App Notification/Not Executed/IAN-NE-004-KYC-SAVE-WITHOUT-STATUS-CHANGE-RAISES-NOTHING.spec.ts`
- Notes: Manual: TC_IAN_004. Blocked: needs a Back Office / admin login, which is not in .env (only the Buyer and Supplier test accounts exist).

### TC-NE-005-KYC-REJECTED-NOTIFIES-THE-SUBMITTER — Back Office rejecting a KYC raises a notification for the submitter
- Priority: High
- Type: Positive
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/In-App Notification/Not Executed/IAN-NE-005-KYC-REJECTED-NOTIFIES-THE-SUBMITTER.spec.ts`
- Notes: Manual: TC_IAN_005. Blocked: needs a Back Office / admin login, which is not in .env (only the Buyer and Supplier test accounts exist).

### TC-NE-006-KYC-REJECTED-NOT-VISIBLE-TO-OTHER-ACCOUNTS — A KYC Rejected notification is not visible to an unrelated Buyer/Supplier
- Priority: High
- Type: Negative
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/In-App Notification/Not Executed/IAN-NE-006-KYC-REJECTED-NOT-VISIBLE-TO-OTHER-ACCOUNTS.spec.ts`
- Notes: Manual: TC_IAN_006. Blocked: needs a Back Office / admin login, which is not in .env (only the Buyer and Supplier test accounts exist). The isolation rule itself is checked with the existing notifications by IAN-SEG-03, IAN-SEG-04 and IAN-SEG-05.

### TC-NE-007-KYC-RESUBMISSION-NOTIFIES-THE-SUBMITTER — Back Office requesting KYC resubmission raises a notification for the submitter
- Priority: High
- Type: Positive
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/In-App Notification/Not Executed/IAN-NE-007-KYC-RESUBMISSION-NOTIFIES-THE-SUBMITTER.spec.ts`
- Notes: Manual: TC_IAN_007. Blocked: needs a Back Office / admin login, which is not in .env (only the Buyer and Supplier test accounts exist).

### TC-NE-008-KYC-RESUBMISSION-TWICE-NO-SILENT-DUPLICATES — Requesting resubmission twice does not silently stack identical alerts
- Priority: Medium
- Type: Negative
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/In-App Notification/Not Executed/IAN-NE-008-KYC-RESUBMISSION-TWICE-NO-SILENT-DUPLICATES.spec.ts`
- Notes: Manual: TC_IAN_008. Blocked: needs a Back Office / admin login, which is not in .env (only the Buyer and Supplier test accounts exist). Expected handling not specified by Dev (manual remark).

### TC-NE-009-KYC-ON-HOLD-NOTIFIES-THE-SUBMITTER — Back Office placing a KYC on hold raises a notification for the submitter
- Priority: High
- Type: Positive
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/In-App Notification/Not Executed/IAN-NE-009-KYC-ON-HOLD-NOTIFIES-THE-SUBMITTER.spec.ts`
- Notes: Manual: TC_IAN_009. Blocked: needs a Back Office / admin login, which is not in .env (only the Buyer and Supplier test accounts exist).

### TC-NE-010-NON-BACK-OFFICE-CANNOT-PLACE-KYC-ON-HOLD — A non-Back-Office role cannot place a KYC on hold and no notification is raised
- Priority: High
- Type: Negative
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/In-App Notification/Not Executed/IAN-NE-010-NON-BACK-OFFICE-CANNOT-PLACE-KYC-ON-HOLD.spec.ts`
- Notes: Manual: TC_IAN_010. Blocked: needs a Back Office / admin login, which is not in .env (only the Buyer and Supplier test accounts exist).

### TC-NE-011-QUICK-STATUS-REJECTED-RAISES-THE-SAME-NOTIFICATION — The quick status endpoint set to Rejected raises the same notification as the standard flow
- Priority: High
- Type: Positive
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/In-App Notification/Not Executed/IAN-NE-011-QUICK-STATUS-REJECTED-RAISES-THE-SAME-NOTIFICATION.spec.ts`
- Notes: Manual: TC_IAN_011. Blocked: needs a Back Office / admin login, which is not in .env (only the Buyer and Supplier test accounts exist). Needs the endpoint and a Back Office token.

### TC-NE-012-QUICK-STATUS-RESUBMISSION-RAISES-THE-SAME-NOTIFICATION — The quick status endpoint set to Resubmission raises the same notification as the standard flow
- Priority: High
- Type: Positive
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/In-App Notification/Not Executed/IAN-NE-012-QUICK-STATUS-RESUBMISSION-RAISES-THE-SAME-NOTIFICATION.spec.ts`
- Notes: Manual: TC_IAN_012. Blocked: needs a Back Office / admin login, which is not in .env (only the Buyer and Supplier test accounts exist). Needs the endpoint and a Back Office token.

### TC-NE-013-QUICK-STATUS-UNAUTHORISED-ROLE-IS-BLOCKED — An unauthorised role cannot use the quick status endpoint
- Priority: High
- Type: Negative
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/In-App Notification/Not Executed/IAN-NE-013-QUICK-STATUS-UNAUTHORISED-ROLE-IS-BLOCKED.spec.ts`
- Notes: Manual: TC_IAN_013. Blocked: needs a Back Office / admin login, which is not in .env (only the Buyer and Supplier test accounts exist). The endpoint is not part of the Buyer/Supplier front end, so its path is unknown.

### TC-NE-014-QUICK-STATUS-UNSUPPORTED-STATUS-IS-REJECTED — The quick status endpoint rejects any status other than Rejected / Resubmission
- Priority: Medium
- Type: Positive
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/In-App Notification/Not Executed/IAN-NE-014-QUICK-STATUS-UNSUPPORTED-STATUS-IS-REJECTED.spec.ts`
- Notes: Manual: TC_IAN_014. Blocked: needs a Back Office / admin login, which is not in .env (only the Buyer and Supplier test accounts exist).

### TC-NE-015-PSP-BANK-APPROVED-NOTIFIES-THE-SUPPLIER — Admin approving bank / PSP details raises a notification for the Supplier
- Priority: High
- Type: Positive
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/In-App Notification/Not Executed/IAN-NE-015-PSP-BANK-APPROVED-NOTIFIES-THE-SUPPLIER.spec.ts`
- Notes: Manual: TC_IAN_015. Blocked: needs a Back Office / admin login, which is not in .env (only the Buyer and Supplier test accounts exist). No PSP notification exists in the account history either.

### TC-NE-016-PSP-BANK-REJECTED-NOTIFIES-THE-SUPPLIER — Admin rejecting bank / PSP details raises a notification for the Supplier
- Priority: High
- Type: Positive
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/In-App Notification/Not Executed/IAN-NE-016-PSP-BANK-REJECTED-NOTIFIES-THE-SUPPLIER.spec.ts`
- Notes: Manual: TC_IAN_016. Blocked: needs a Back Office / admin login, which is not in .env (only the Buyer and Supplier test accounts exist). No PSP notification exists in the account history either.

### TC-NE-017-PSP-REJECTED-NOT-VISIBLE-TO-THE-BUYER — A PSP / Bank Details Rejected notification is not visible to the Buyer side
- Priority: High
- Type: Negative
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/In-App Notification/Not Executed/IAN-NE-017-PSP-REJECTED-NOT-VISIBLE-TO-THE-BUYER.spec.ts`
- Notes: Manual: TC_IAN_017. Blocked: needs a Back Office / admin login, which is not in .env (only the Buyer and Supplier test accounts exist). The Buyer/Supplier segregation is checked with the existing notifications by IAN-SEG-01 and IAN-SEG-02.

### TC-NE-018-FAILED-ADMIN-ACTION-RAISES-NO-NOTIFICATION — A failed admin approve / reject raises no notification
- Priority: Medium
- Type: Negative
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/In-App Notification/Not Executed/IAN-NE-018-FAILED-ADMIN-ACTION-RAISES-NO-NOTIFICATION.spec.ts`
- Notes: Manual: TC_IAN_018. Blocked: needs a Back Office / admin login, which is not in .env (only the Buyer and Supplier test accounts exist). Needs a forced system error.

### TC-NE-020-INVALID-INVOICE-RAISES-NO-NOTIFICATION — An invoice that fails validation raises no notification
- Priority: High
- Type: Negative
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/In-App Notification/Not Executed/IAN-NE-020-INVALID-INVOICE-RAISES-NO-NOTIFICATION.spec.ts`
- Notes: Manual: TC_IAN_020. Not automated: the create-invoice form belongs to the Supplier Invoices module (not built yet), and a script that submits it must guard against a real invoice being raised (invoices cannot be deleted). A direct visit to the form after a page refresh also sent the session back to Sign In.

### TC-NE-022-NO-INVOICE-RECEIVED-BEFORE-THE-PDF-IS-READY — The Buyer gets no "Invoice Received" notification before the invoice PDF is generated
- Priority: Medium
- Type: Negative
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/In-App Notification/Not Executed/IAN-NE-022-NO-INVOICE-RECEIVED-BEFORE-THE-PDF-IS-READY.spec.ts`
- Notes: Manual: TC_IAN_022. Blocked: needs a real UAT action (raise / pay / withdraw) that cannot be undone; not done without the owner's approval. The window is a few seconds and needs a live raise; the notification wording is checked by IAN-DATA-02.

### TC-NE-026-PAID-INVOICE-CANNOT-BE-WITHDRAWN — An already paid invoice cannot be withdrawn and no withdrawal notification is raised
- Priority: High
- Type: Negative
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/In-App Notification/Not Executed/IAN-NE-026-PAID-INVOICE-CANNOT-BE-WITHDRAWN.spec.ts`
- Notes: Manual: TC_IAN_026. Blocked: needs a real UAT action (raise / pay / withdraw) that cannot be undone; not done without the owner's approval. Needs the Supplier Invoices page and a paid invoice; the Supplier Invoices module is not built yet.

### TC-NE-028-BUYER-CANNOT-REJECT-ANOTHER-BUYERS-INVOICE — A Buyer cannot request rejection on another Buyer's invoice
- Priority: High
- Type: Negative
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/In-App Notification/Not Executed/IAN-NE-028-BUYER-CANNOT-REJECT-ANOTHER-BUYERS-INVOICE.spec.ts`
- Notes: Manual: TC_IAN_028. Blocked: needs a second, separate user of another entity that is not a test account.

### TC-NE-030-DISPUTE-AFTER-FINAL-REJECTION-IS-BLOCKED — A dispute cannot be raised once the rejection is final
- Priority: High
- Type: Negative
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/In-App Notification/Not Executed/IAN-NE-030-DISPUTE-AFTER-FINAL-REJECTION-IS-BLOCKED.spec.ts`
- Notes: Manual: TC_IAN_030. Blocked: needs a real UAT action (raise / pay / withdraw) that cannot be undone; not done without the owner's approval. Needs an invoice at Final Rejection.

### TC-NE-032-STALE-REJECTION-DOES-NOT-REFIRE-FINAL-NOTICE — A stale rejection request does not fire a second Final Rejection notification after reinstatement
- Priority: Medium
- Type: Negative
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/In-App Notification/Not Executed/IAN-NE-032-STALE-REJECTION-DOES-NOT-REFIRE-FINAL-NOTICE.spec.ts`
- Notes: Manual: TC_IAN_032. Blocked: needs a real UAT action (raise / pay / withdraw) that cannot be undone; not done without the owner's approval. Also needs the reinstate action, which has no notification template on record.

### TC-NE-033-REINSTATE-NOTIFIES-BUYER-AND-SUPPLIER — Reinstating a withdrawn / rejected invoice notifies the Buyer and the Supplier
- Priority: High
- Type: Positive
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/In-App Notification/Not Executed/IAN-NE-033-REINSTATE-NOTIFIES-BUYER-AND-SUPPLIER.spec.ts`
- Notes: Manual: TC_IAN_033. Blocked: no "reinstated" notification exists in either account's history and the Reinstate action is a Back Office / invoice action not available to the test accounts. Blocked: needs a real UAT action (raise / pay / withdraw) that cannot be undone; not done without the owner's approval.

### TC-NE-034-REINSTATE-ON-AN-ACTIVE-INVOICE-IS-BLOCKED — Reinstate is unavailable for an invoice that was never withdrawn or rejected
- Priority: Medium
- Type: Negative
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/In-App Notification/Not Executed/IAN-NE-034-REINSTATE-ON-AN-ACTIVE-INVOICE-IS-BLOCKED.spec.ts`
- Notes: Manual: TC_IAN_034. Blocked: needs a real UAT action (raise / pay / withdraw) that cannot be undone; not done without the owner's approval.

### TC-NE-036-INVALID-OFFLINE-PAYMENT-RAISES-NO-NOTIFICATION — An invalid offline payment entry raises no notification
- Priority: High
- Type: Negative
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/In-App Notification/Not Executed/IAN-NE-036-INVALID-OFFLINE-PAYMENT-RAISES-NO-NOTIFICATION.spec.ts`
- Notes: Manual: TC_IAN_036. Blocked: needs a Back Office / admin login, which is not in .env (only the Buyer and Supplier test accounts exist).

### TC-NE-041-DOCUMENT-EXPIRY-REMINDER-AT-EACH-THRESHOLD — A document expiry reminder is raised at 3 / 7 / 10 / 15 / 20 / 30 days
- Priority: High
- Type: Positive
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/In-App Notification/Not Executed/IAN-NE-041-DOCUMENT-EXPIRY-REMINDER-AT-EACH-THRESHOLD.spec.ts`
- Notes: Manual: TC_IAN_041. Blocked: needs documents that reach each threshold on a chosen date (time travel / Back Office). Live finding: the only document reminder on record is "pending signature for N day(s)" raised EVERY day, not at those thresholds - see IAN-DATA-18 and OQ-IAN-1.

### TC-NE-042-NO-REMINDER-FOR-A-RENEWED-DOCUMENT — No further reminder is raised for a document that was renewed
- Priority: Medium
- Type: Negative
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/In-App Notification/Not Executed/IAN-NE-042-NO-REMINDER-FOR-A-RENEWED-DOCUMENT.spec.ts`
- Notes: Manual: TC_IAN_042. Blocked: needs a renewable document and time passing; see TC_IAN_041.

### TC-NE-043-DEACTIVATED-ADMIN-GETS-NO-DOCUMENT-REMINDER — A deactivated administrator does not receive the document expiry reminder
- Priority: Medium
- Type: Negative
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/In-App Notification/Not Executed/IAN-NE-043-DEACTIVATED-ADMIN-GETS-NO-DOCUMENT-REMINDER.spec.ts`
- Notes: Manual: TC_IAN_043. Blocked: needs a Back Office / admin login, which is not in .env (only the Buyer and Supplier test accounts exist).

### TC-NE-045-DUPLICATE-SUPPLIER-RAISES-NO-NEW-CLIENT-NOTIFICATION — Adding a supplier that is already mapped raises no "supplier added" notification
- Priority: High
- Type: Negative
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/In-App Notification/Not Executed/IAN-NE-045-DUPLICATE-SUPPLIER-RAISES-NO-NEW-CLIENT-NOTIFICATION.spec.ts`
- Notes: Manual: TC_IAN_045. Blocked: needs a real UAT action (raise / pay / withdraw) that cannot be undone; not done without the owner's approval. Adding a supplier cannot be deleted afterwards (Add Supplier module).

### TC-NE-046-RM-REASSIGNED-NOTIFIES-USER-AND-ADMINS — Reassigning the Relationship Manager notifies the registered user and all active admins
- Priority: High
- Type: Positive
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/In-App Notification/Not Executed/IAN-NE-046-RM-REASSIGNED-NOTIFIES-USER-AND-ADMINS.spec.ts`
- Notes: Manual: TC_IAN_046. Blocked: needs a Back Office / admin login, which is not in .env (only the Buyer and Supplier test accounts exist). No RM notification exists in the account history either.

### TC-NE-047-DEACTIVATED-ADMIN-GETS-NO-RM-NOTIFICATION — A deactivated administrator does not receive the RM Reassignment notification
- Priority: Medium
- Type: Negative
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/In-App Notification/Not Executed/IAN-NE-047-DEACTIVATED-ADMIN-GETS-NO-RM-NOTIFICATION.spec.ts`
- Notes: Manual: TC_IAN_047. Blocked: needs a Back Office / admin login, which is not in .env (only the Buyer and Supplier test accounts exist).

### TC-NE-048-INVALID-RM-REASSIGNMENT-RAISES-NO-NOTIFICATION — An invalid RM reassignment raises no notification
- Priority: Medium
- Type: Negative
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/In-App Notification/Not Executed/IAN-NE-048-INVALID-RM-REASSIGNMENT-RAISES-NO-NOTIFICATION.spec.ts`
- Notes: Manual: TC_IAN_048. Blocked: needs a Back Office / admin login, which is not in .env (only the Buyer and Supplier test accounts exist).

### TC-NE-049-TICKET-STATUS-CHANGE-NOTIFIES-THE-RAISER — Admin changing a support ticket status notifies the Buyer/Supplier who raised it
- Priority: High
- Type: Positive
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/In-App Notification/Not Executed/IAN-NE-049-TICKET-STATUS-CHANGE-NOTIFIES-THE-RAISER.spec.ts`
- Notes: Manual: TC_IAN_049. Blocked: needs a Back Office / admin login, which is not in .env (only the Buyer and Supplier test accounts exist). Tickets raised by the test accounts exist (Help modules) but no ticket-status notification is on record.

### TC-NE-050-TICKET-SAVE-WITHOUT-STATUS-CHANGE-RAISES-NOTHING — Saving a ticket without a status change raises no notification
- Priority: Medium
- Type: Negative
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/In-App Notification/Not Executed/IAN-NE-050-TICKET-SAVE-WITHOUT-STATUS-CHANGE-RAISES-NOTHING.spec.ts`
- Notes: Manual: TC_IAN_050. Blocked: needs a Back Office / admin login, which is not in .env (only the Buyer and Supplier test accounts exist).

### TC-NE-051-SCHEDULED-REPORT-COMPLETE-NOTIFIES-USER-AND-ADMINS — A completed scheduled report run notifies the registered user and all active admins
- Priority: Medium
- Type: Positive
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/In-App Notification/Not Executed/IAN-NE-051-SCHEDULED-REPORT-COMPLETE-NOTIFIES-USER-AND-ADMINS.spec.ts`
- Notes: Manual: TC_IAN_051. Blocked: needs a Back Office / admin login, which is not in .env (only the Buyer and Supplier test accounts exist). Manual remark: unclear whether this raises an in-app notification at all (OQ-IAN-2).

### TC-NE-052-FAILED-SCHEDULED-REPORT-RAISES-NO-READY-NOTIFICATION — A failed scheduled report run raises no "report ready" notification
- Priority: Medium
- Type: Negative
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/In-App Notification/Not Executed/IAN-NE-052-FAILED-SCHEDULED-REPORT-RAISES-NO-READY-NOTIFICATION.spec.ts`
- Notes: Manual: TC_IAN_052. Blocked: needs a Back Office / admin login, which is not in .env (only the Buyer and Supplier test accounts exist).

### TC-NE-058-READ-NOTIFICATIONS-KEPT-FOR-THE-RETENTION-PERIOD — Read notifications stay visible for the configured retention period
- Priority: Low
- Type: Positive
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/In-App Notification/Not Executed/IAN-NE-058-READ-NOTIFICATIONS-KEPT-FOR-THE-RETENTION-PERIOD.spec.ts`
- Notes: Manual: TC_IAN_058. Blocked: the retention period is not specified by Dev (manual remark, OQ-IAN-3). Live finding: the oldest notification on record (4 Sep 2026) is still listed.

### TC-NE-063-ALL-ACTIVE-ADMINS-GET-THE-SAME-ADMIN-NOTIFICATIONS — All active administrators receive the same administrative notifications
- Priority: Medium
- Type: Positive
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/In-App Notification/Not Executed/IAN-NE-063-ALL-ACTIVE-ADMINS-GET-THE-SAME-ADMIN-NOTIFICATIONS.spec.ts`
- Notes: Manual: TC_IAN_063. Blocked: needs a Back Office / admin login, which is not in .env (only the Buyer and Supplier test accounts exist).

### TC-NE-064-ADMIN-NOTIFICATIONS-RESPECT-REGION-SCOPE — Administrator notifications respect entity / region scoping
- Priority: Medium
- Type: Positive
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/In-App Notification/Not Executed/IAN-NE-064-ADMIN-NOTIFICATIONS-RESPECT-REGION-SCOPE.spec.ts`
- Notes: Manual: TC_IAN_064. Blocked: needs a Back Office / admin login, which is not in .env (only the Buyer and Supplier test accounts exist). Whether "all active administrators" is platform wide or region scoped is not confirmed by Dev (OQ-IAN-4).

### TC-PAGE-B01-BUYER-PAY-INVOICES — On the Buyer "Pay invoices" page the bell shows the same badge and opens the same list
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-PAGE-B01-BUYER-PAY-INVOICES.spec.ts`
- Notes: Manual: page-wise.

### TC-PAGE-B02-BUYER-SUPPLIERS — On the Buyer "Suppliers" page the bell shows the same badge and opens the same list
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-PAGE-B02-BUYER-SUPPLIERS.spec.ts`
- Notes: Manual: page-wise.

### TC-PAGE-B03-BUYER-REPORTS — On the Buyer "Reports" page the bell shows the same badge and opens the same list
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-PAGE-B03-BUYER-REPORTS.spec.ts`
- Notes: Manual: page-wise.

### TC-PAGE-B04-BUYER-ADMIN — On the Buyer "Admin" page the bell shows the same badge and opens the same list
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-PAGE-B04-BUYER-ADMIN.spec.ts`
- Notes: Manual: page-wise.

### TC-PAGE-B05-BUYER-HELP — On the Buyer "Help" page the bell shows the same badge and opens the same list
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-PAGE-B05-BUYER-HELP.spec.ts`
- Notes: Manual: page-wise.

### TC-PAGE-B06-BUYER-ENTITY — On the Buyer "Entity" page the bell shows the same badge and opens the same list
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-PAGE-B06-BUYER-ENTITY.spec.ts`
- Notes: Manual: page-wise.

### TC-PAGE-B07-BUYER-REFRESH-ON-PAY-INVOICES-KEEPS-THE-BELL — The Buyer bell is still there after the "Pay invoices" page is refreshed
- Priority: Medium
- Type: Negative
- Result: FAIL on purpose (known defect KI-IAN-001: the script asserts the correct behaviour)
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-PAGE-B07-BUYER-REFRESH-ON-PAY-INVOICES-KEEPS-THE-BELL.spec.ts`
- Notes: Manual: page-wise. Known defect KI-IAN-001 (Know Issues).

### TC-PAGE-B08-BUYER-REFRESH-ON-HELP-KEEPS-THE-BELL — The Buyer bell is still there after the "Help" page is refreshed
- Priority: Medium
- Type: Negative
- Result: FAIL on purpose (known defect KI-IAN-001: the script asserts the correct behaviour)
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-PAGE-B08-BUYER-REFRESH-ON-HELP-KEEPS-THE-BELL.spec.ts`
- Notes: Manual: page-wise. Known defect KI-IAN-001 (Know Issues).

### TC-PAGE-B09-BUYER-REFRESH-ON-DASHBOARD-KEEPS-THE-BELL — The Buyer bell is still there after the Dashboard is refreshed
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-PAGE-B09-BUYER-REFRESH-ON-DASHBOARD-KEEPS-THE-BELL.spec.ts`
- Notes: Manual: page-wise.

### TC-PAGE-B10-BUYER-BACK-BUTTON-KEEPS-THE-BELL — The bell is still there after going to another page and pressing Back
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-PAGE-B10-BUYER-BACK-BUTTON-KEEPS-THE-BELL.spec.ts`
- Notes: Manual: page-wise.

### TC-PAGE-B11-BUYER-POLLING-CONTINUES-ON-OTHER-PAGES — The list keeps being refreshed while the user is on another page
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-PAGE-B11-BUYER-POLLING-CONTINUES-ON-OTHER-PAGES.spec.ts`
- Notes: Manual: TC_IAN_059.

### TC-PAGE-B12-BUYER-NEW-NOTIFICATION-ARRIVES-ON-ANOTHER-PAGE — A notification that arrives while the user is on another page raises the badge there
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-PAGE-B12-BUYER-NEW-NOTIFICATION-ARRIVES-ON-ANOTHER-PAGE.spec.ts`
- Notes: Manual: TC_IAN_059.

### TC-PAGE-S01-SUPPLIER-BUYERS — On the Supplier "Buyers" page the bell shows the same badge and opens the same list
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-PAGE-S01-SUPPLIER-BUYERS.spec.ts`
- Notes: Manual: page-wise.

### TC-PAGE-S02-SUPPLIER-INVOICE — On the Supplier "Invoice" page the bell shows the same badge and opens the same list
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-PAGE-S02-SUPPLIER-INVOICE.spec.ts`
- Notes: Manual: page-wise.

### TC-PAGE-S03-SUPPLIER-REPORTS — On the Supplier "Reports" page the bell shows the same badge and opens the same list
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-PAGE-S03-SUPPLIER-REPORTS.spec.ts`
- Notes: Manual: page-wise.

### TC-PAGE-S04-SUPPLIER-ADMIN — On the Supplier "Admin" page the bell shows the same badge and opens the same list
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-PAGE-S04-SUPPLIER-ADMIN.spec.ts`
- Notes: Manual: page-wise.

### TC-PAGE-S05-SUPPLIER-HELP — On the Supplier "Help" page the bell shows the same badge and opens the same list
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-PAGE-S05-SUPPLIER-HELP.spec.ts`
- Notes: Manual: page-wise.

### TC-PAGE-S06-SUPPLIER-ENTITY — On the Supplier "Entity" page the bell shows the same badge and opens the same list
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-PAGE-S06-SUPPLIER-ENTITY.spec.ts`
- Notes: Manual: page-wise.

### TC-PAGE-S07-SUPPLIER-REFRESH-ON-INVOICE-KEEPS-THE-BELL — The Supplier bell is still there after the "Invoice" page is refreshed
- Priority: Medium
- Type: Negative
- Result: FAIL on purpose (known defect KI-IAN-001: the script asserts the correct behaviour)
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-PAGE-S07-SUPPLIER-REFRESH-ON-INVOICE-KEEPS-THE-BELL.spec.ts`
- Notes: Manual: page-wise. Known defect KI-IAN-001 (Know Issues).

### TC-PAGE-S08-SUPPLIER-REFRESH-ON-ENTITY-KEEPS-THE-BELL — The Supplier bell is still there after the "Entity" page is refreshed
- Priority: Medium
- Type: Negative
- Result: FAIL on purpose (known defect KI-IAN-001: the script asserts the correct behaviour)
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-PAGE-S08-SUPPLIER-REFRESH-ON-ENTITY-KEEPS-THE-BELL.spec.ts`
- Notes: Manual: page-wise. Known defect KI-IAN-001 (Know Issues).

### TC-PANEL-01-EMPTY-STATE-SAYS-NO-NOTIFICATIONS-FOUND — With no notifications the panel says "No Notifications Found"
- Priority: Medium
- Type: Edge
- Result: FAIL on purpose (known defect KI-IAN-010: the script asserts the correct behaviour)
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-PANEL-01-EMPTY-STATE-SAYS-NO-NOTIFICATIONS-FOUND.spec.ts`
- Notes: Manual: extra. Known defect KI-IAN-010 (Know Issues).

### TC-PANEL-02-BUYER-LIST-IS-NEWEST-FIRST — The Buyer notification centre lists the notifications newest first (same order as the server)
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-PANEL-02-BUYER-LIST-IS-NEWEST-FIRST.spec.ts`
- Notes: Manual: TC_IAN_054.

### TC-PANEL-03-SUPPLIER-LIST-IS-NEWEST-FIRST — The Supplier notification centre lists the notifications newest first (same order as the server)
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-PANEL-03-SUPPLIER-LIST-IS-NEWEST-FIRST.spec.ts`
- Notes: Manual: TC_IAN_054.

### TC-PANEL-04-UNREAD-ITEMS-HAVE-A-DOT-AND-READ-ITEMS-DO-NOT — Unread notifications are highlighted with a dot, read ones are not
- Priority: High
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-PANEL-04-UNREAD-ITEMS-HAVE-A-DOT-AND-READ-ITEMS-DO-NOT.spec.ts`
- Notes: Manual: TC_IAN_055.

### TC-PANEL-05-LONG-MESSAGE-WRAPS-INSIDE-THE-PANEL — A very long message wraps and does not push the panel wider
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-PANEL-05-LONG-MESSAGE-WRAPS-INSIDE-THE-PANEL.spec.ts`
- Notes: Manual: extra.

### TC-PANEL-06-HTML-IN-A-MESSAGE-IS-SHOWN-AS-TEXT — HTML inside a notification message is shown as plain text and never runs
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-PANEL-06-HTML-IN-A-MESSAGE-IS-SHOWN-AS-TEXT.spec.ts`
- Notes: Manual: extra.

### TC-PANEL-07-ARABIC-ACCENTS-AND-EMOJI-ARE-SHOWN-AS-SENT — Arabic, accented letters and emoji in a message are shown exactly as sent
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-PANEL-07-ARABIC-ACCENTS-AND-EMOJI-ARE-SHOWN-AS-SENT.spec.ts`
- Notes: Manual: extra.

### TC-PANEL-08-MANY-NOTIFICATIONS-SCROLL-INSIDE-THE-PANEL — With many notifications the panel keeps a fixed height and scrolls; every item can be reached
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-PANEL-08-MANY-NOTIFICATIONS-SCROLL-INSIDE-THE-PANEL.spec.ts`
- Notes: Manual: extra.

### TC-PANEL-09-REPEATED-POLLS-DO-NOT-DUPLICATE-ITEMS — The same list coming back on every poll does not add duplicates
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-PANEL-09-REPEATED-POLLS-DO-NOT-DUPLICATE-ITEMS.spec.ts`
- Notes: Manual: extra.

### TC-PANEL-10-BUYER-NO-UNDEFINED-NAN-NULL — No Buyer notification shows undefined, NaN or null
- Priority: High
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-PANEL-10-BUYER-NO-UNDEFINED-NAN-NULL.spec.ts`
- Notes: Manual: TC_IAN_062.

### TC-PANEL-11-SUPPLIER-NO-UNDEFINED-NAN-NULL — No Supplier notification shows undefined, NaN or null
- Priority: High
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-PANEL-11-SUPPLIER-NO-UNDEFINED-NAN-NULL.spec.ts`
- Notes: Manual: TC_IAN_062.

### TC-PANEL-12-A-MESSAGE-WITHOUT-TEXT-IS-NOT-SHOWN-AS-NULL — A notification whose message is missing does not display null or undefined
- Priority: High
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-PANEL-12-A-MESSAGE-WITHOUT-TEXT-IS-NOT-SHOWN-AS-NULL.spec.ts`
- Notes: Manual: TC_IAN_062.

### TC-PANEL-13-LOAD-MORE-IS-HIDDEN-WHEN-THERE-IS-ONE-PAGE — Load More is not shown when the server returns everything in one page
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-PANEL-13-LOAD-MORE-IS-HIDDEN-WHEN-THERE-IS-ONE-PAGE.spec.ts`
- Notes: Manual: extra.

### TC-PANEL-14-LOAD-MORE-ASKS-FOR-THE-NEXT-PAGE — Load More requests the next page and adds its notifications to the list
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-PANEL-14-LOAD-MORE-ASKS-FOR-THE-NEXT-PAGE.spec.ts`
- Notes: Manual: extra.

### TC-PANEL-15-LOAD-MORE-DISAPPEARS-ON-THE-LAST-PAGE — Load More disappears once the last page has been loaded
- Priority: Medium
- Type: Edge
- Result: FAIL on purpose (known defect KI-IAN-003: the script asserts the correct behaviour)
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-PANEL-15-LOAD-MORE-DISAPPEARS-ON-THE-LAST-PAGE.spec.ts`
- Notes: Manual: extra. Known defect KI-IAN-003 (Know Issues).

### TC-PANEL-16-DARK-THEME-PANEL-IS-DARK — In the dark theme the notification panel uses the dark background
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-PANEL-16-DARK-THEME-PANEL-IS-DARK.spec.ts`
- Notes: Manual: extra.

### TC-POLL-01-LIST-IS-REFRESHED-EVERY-ABOUT-12-SECONDS — The notification list is refreshed in the background about every 12 seconds
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-POLL-01-LIST-IS-REFRESHED-EVERY-ABOUT-12-SECONDS.spec.ts`
- Notes: Manual: TC_IAN_059.

### TC-POLL-02-NEW-NOTIFICATION-APPEARS-IN-THE-OPEN-PANEL — A new notification shows up at the top of the open panel without a page refresh
- Priority: Medium
- Type: Negative
- Result: FAIL on purpose (known defect KI-IAN-005: the script asserts the correct behaviour)
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-POLL-02-NEW-NOTIFICATION-APPEARS-IN-THE-OPEN-PANEL.spec.ts`
- Notes: Manual: TC_IAN_059. Known defect KI-IAN-005 (Know Issues).

### TC-POLL-03-LIST-ERROR-DOES-NOT-BREAK-THE-PAGE — If the notification list fails (HTTP 500) the page keeps working and shows no badge
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-POLL-03-LIST-ERROR-DOES-NOT-BREAK-THE-PAGE.spec.ts`
- Notes: Manual: extra.

### TC-POLL-04-LIST-RECOVERS-AFTER-AN-ERROR — After two failed list calls the next good answer fills the badge
- Priority: Medium
- Type: Negative
- Result: FAIL on purpose (known defect KI-IAN-011: the script asserts the correct behaviour)
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-POLL-04-LIST-RECOVERS-AFTER-AN-ERROR.spec.ts`
- Notes: Manual: extra. Known defect KI-IAN-011 (Know Issues).

### TC-POLL-05-SLOW-LIST-DOES-NOT-BLOCK-THE-PAGE — A slow list (6 seconds) does not block the bell or the menu
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-POLL-05-SLOW-LIST-DOES-NOT-BLOCK-THE-PAGE.spec.ts`
- Notes: Manual: extra.

### TC-POLL-06-COUNT-FROM-THE-SERVER-IS-SHOWN-AS-IS — The badge follows the unread count the server sends
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-POLL-06-COUNT-FROM-THE-SERVER-IS-SHOWN-AS-IS.spec.ts`
- Notes: Manual: extra.

### TC-READ-01-CLICK-MARKS-READ-AND-LOWERS-THE-BADGE — Clicking an unread notification marks it read and the badge drops by one
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-READ-01-CLICK-MARKS-READ-AND-LOWERS-THE-BADGE.spec.ts`
- Notes: Manual: TC_IAN_055.

### TC-READ-02-CLICKING-A-READ-ITEM-KEEPS-THE-BADGE — Clicking an already read notification does not change the badge
- Priority: High
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-READ-02-CLICKING-A-READ-ITEM-KEEPS-THE-BADGE.spec.ts`
- Notes: Manual: TC_IAN_055.

### TC-READ-03-MARK-ALL-AS-READ-CLEARS-THE-BADGE — Mark All as Read marks every notification read and clears the badge
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-READ-03-MARK-ALL-AS-READ-CLEARS-THE-BADGE.spec.ts`
- Notes: Manual: TC_IAN_057.

### TC-READ-04-MARK-ALL-LINK-APPEARS-ON-HOVER-OF-THE-MENU-ICON — Mark All as Read is offered next to the three-dot icon of the panel
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-READ-04-MARK-ALL-LINK-APPEARS-ON-HOVER-OF-THE-MENU-ICON.spec.ts`
- Notes: Manual: TC_IAN_057.

### TC-READ-05-MARK-ALL-TWICE-STAYS-AT-ZERO — Using Mark All as Read a second time keeps the badge empty and shows no error
- Priority: Medium
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-READ-05-MARK-ALL-TWICE-STAYS-AT-ZERO.spec.ts`
- Notes: Manual: TC_IAN_057.

### TC-READ-06-SERVER-ERROR-KEEPS-THE-NOTIFICATION-UNREAD — If marking as read fails on the server the notification stays unread and the badge does not drop
- Priority: High
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-READ-06-SERVER-ERROR-KEEPS-THE-NOTIFICATION-UNREAD.spec.ts`
- Notes: Manual: TC_IAN_055.

### TC-READ-07-DOUBLE-CLICK-LOWERS-THE-BADGE-ONCE — Double-clicking one notification lowers the badge by one, not two
- Priority: High
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-READ-07-DOUBLE-CLICK-LOWERS-THE-BADGE-ONCE.spec.ts`
- Notes: Manual: TC_IAN_055.

### TC-READ-08-UNREAD-FILTER-SHOWS-ONLY-UNREAD — The Unread filter lists only the unread notifications
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-READ-08-UNREAD-FILTER-SHOWS-ONLY-UNREAD.spec.ts`
- Notes: Manual: extra.

### TC-READ-09-ALL-FILTER-BRINGS-THE-READ-ONES-BACK — Switching from Unread back to All lists the read notifications again
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-READ-09-ALL-FILTER-BRINGS-THE-READ-ONES-BACK.spec.ts`
- Notes: Manual: extra.

### TC-READ-10-UNREAD-FILTER-SURVIVES-THE-NEXT-POLL — The Unread filter stays applied when the page refreshes the list in the background
- Priority: Medium
- Type: Negative
- Result: FAIL on purpose (known defect KI-IAN-004: the script asserts the correct behaviour)
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-READ-10-UNREAD-FILTER-SURVIVES-THE-NEXT-POLL.spec.ts`
- Notes: Manual: extra. Known defect KI-IAN-004 (Know Issues).

### TC-READ-11-READ-STATE-IS-KEPT-AFTER-A-REFRESH — A notification marked read stays read after the page is reloaded
- Priority: High
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-READ-11-READ-STATE-IS-KEPT-AFTER-A-REFRESH.spec.ts`
- Notes: Manual: TC_IAN_055.

### TC-READ-12-MARK-ALL-IS-KEPT-AFTER-A-REFRESH — Mark All as Read is still in effect after the page is reloaded
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-READ-12-MARK-ALL-IS-KEPT-AFTER-A-REFRESH.spec.ts`
- Notes: Manual: TC_IAN_057.

### TC-READ-13-CLICKING-A-NOTIFICATION-OPENS-ITS-RECORD — Clicking a notification takes the user to the record it is about (deep link)
- Priority: High
- Type: Positive
- Result: FAIL on purpose (known defect KI-IAN-002: the script asserts the correct behaviour)
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-READ-13-CLICKING-A-NOTIFICATION-OPENS-ITS-RECORD.spec.ts`
- Notes: Manual: TC_IAN_056. Known defect KI-IAN-002 (Know Issues).

### TC-READ-14-CLICK-KEEPS-THE-PANEL-OPEN — Clicking a notification keeps the panel open so several can be read in a row
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-READ-14-CLICK-KEEPS-THE-PANEL-OPEN.spec.ts`
- Notes: Manual: TC_IAN_055.

### TC-READ-15-REAL-BUYER-CLICK-NEVER-CHANGES-UAT-DATA — Guard: a click on a real notification only sends the mark-as-read call to the local answer
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-READ-15-REAL-BUYER-CLICK-NEVER-CHANGES-UAT-DATA.spec.ts`
- Notes: Manual: extra.

### TC-SEG-01-BUYER-ONLY-GETS-BUYER-AUDIENCE-NOTIFICATIONS — The Buyer notification centre only holds notifications meant for a Buyer, never Supplier-only ones
- Priority: High
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-SEG-01-BUYER-ONLY-GETS-BUYER-AUDIENCE-NOTIFICATIONS.spec.ts`
- Notes: Manual: TC_IAN_060, TC_IAN_017.

### TC-SEG-02-SUPPLIER-ONLY-GETS-SUPPLIER-AUDIENCE-NOTIFICATIONS — The Supplier notification centre only holds notifications meant for a Supplier, never Buyer-only ones
- Priority: High
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-SEG-02-SUPPLIER-ONLY-GETS-SUPPLIER-AUDIENCE-NOTIFICATIONS.spec.ts`
- Notes: Manual: TC_IAN_060.

### TC-SEG-03-EVERY-NOTIFICATION-BELONGS-TO-ONE-USER-AND-ONE-ENTITY — All notifications in a list belong to the same signed-in user and the same entity
- Priority: High
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-SEG-03-EVERY-NOTIFICATION-BELONGS-TO-ONE-USER-AND-ONE-ENTITY.spec.ts`
- Notes: Manual: TC_IAN_061.

### TC-SEG-04-BUYER-CANNOT-READ-THE-SUPPLIERS-LIST — A signed-in buyer asking for the supplier's notification list gets nothing of the supplier's
- Priority: High
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-SEG-04-BUYER-CANNOT-READ-THE-SUPPLIERS-LIST.spec.ts`
- Notes: Manual: TC_IAN_061.

### TC-SEG-05-SUPPLIER-CANNOT-READ-THE-BUYERS-LIST — A signed-in supplier asking for the buyer's notification list gets nothing of the buyer's
- Priority: High
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/In-App Notification/IAN-SEG-05-SUPPLIER-CANNOT-READ-THE-BUYERS-LIST.spec.ts`
- Notes: Manual: TC_IAN_061.

## Traceability: manual case to script (tab "In_App Notification", 64 cases)
| Manual case | Description | Script(s) | Status |
|---|---|---|---|
| TC_IAN_001 | Verify an in-app notification is raised when a buyer/supplier completes onboarding and status changes to KYC Pending | IAN-NE-001-ONBOARDING-SUBMITTED-NOTIFIES-REVIEW-TEAM | NOT EXECUTED |
| TC_IAN_002 | Verify no onboarding-submitted notification is raised if the application fails validation | IAN-NE-002-INVALID-ONBOARDING-RAISES-NO-NOTIFICATION | NOT EXECUTED |
| TC_IAN_003 | Verify an in-app notification is raised to the submitting Buyer/Supplier when Back Office approves the KYC | IAN-NE-003-KYC-APPROVED-NOTIFIES-THE-SUBMITTER | NOT EXECUTED |
| TC_IAN_004 | Verify no KYC Approved notification is raised if the record is saved without an actual status change | IAN-NE-004-KYC-SAVE-WITHOUT-STATUS-CHANGE-RAISES-NOTHING | NOT EXECUTED |
| TC_IAN_005 | Verify an in-app notification is raised to the submitting Buyer/Supplier when Back Office rejects the KYC | IAN-NE-005-KYC-REJECTED-NOTIFIES-THE-SUBMITTER | NOT EXECUTED |
| TC_IAN_006 | Verify a KYC Rejected notification is NOT visible to any other unrelated Buyer/Supplier account | IAN-NE-006-KYC-REJECTED-NOT-VISIBLE-TO-OTHER-ACCOUNTS | NOT EXECUTED |
| TC_IAN_007 | Verify an in-app notification is raised to the submitting Buyer/Supplier when Back Office requests KYC resubmission | IAN-NE-007-KYC-RESUBMISSION-NOTIFIES-THE-SUBMITTER | NOT EXECUTED |
| TC_IAN_008 | Verify requesting resubmission twice in a row for the same application does not raise duplicate notifications unnecessarily | IAN-NE-008-KYC-RESUBMISSION-TWICE-NO-SILENT-DUPLICATES | NOT EXECUTED |
| TC_IAN_009 | Verify an in-app notification is raised to the submitting Buyer/Supplier when Back Office places the KYC on hold | IAN-NE-009-KYC-ON-HOLD-NOTIFIES-THE-SUBMITTER | NOT EXECUTED |
| TC_IAN_010 | Verify a non-Back-Office role cannot place a KYC on hold, and no notification is raised | IAN-NE-010-NON-BACK-OFFICE-CANNOT-PLACE-KYC-ON-HOLD | NOT EXECUTED |
| TC_IAN_011 | Verify using the quick status endpoint to set status to Rejected raises the same notification as the standard KYC Rejected flow | IAN-NE-011-QUICK-STATUS-REJECTED-RAISES-THE-SAME-NOTIFICATION | NOT EXECUTED |
| TC_IAN_012 | Verify using the quick status endpoint to set status to Resubmission raises the same notification as the standard resubmission flow | IAN-NE-012-QUICK-STATUS-RESUBMISSION-RAISES-THE-SAME-NOTIFICATION | NOT EXECUTED |
| TC_IAN_013 | Verify an unauthorised role cannot use the quick status endpoint, and no notification is raised | IAN-NE-013-QUICK-STATUS-UNAUTHORISED-ROLE-IS-BLOCKED | NOT EXECUTED |
| TC_IAN_014 | Verify the quick status endpoint rejects an unsupported target status (anything other than Rejected/Resubmission) | IAN-NE-014-QUICK-STATUS-UNSUPPORTED-STATUS-IS-REJECTED | NOT EXECUTED |
| TC_IAN_015 | Verify the Supplier receives an in-app notification when Admin approves their bank/PSP details | IAN-NE-015-PSP-BANK-APPROVED-NOTIFIES-THE-SUPPLIER | NOT EXECUTED |
| TC_IAN_016 | Verify the Supplier receives an in-app notification when Admin rejects their bank/PSP details | IAN-NE-016-PSP-BANK-REJECTED-NOTIFIES-THE-SUPPLIER | NOT EXECUTED |
| TC_IAN_017 | Verify a PSP/Bank Details Rejected notification is NOT visible to the Buyer side of any relationship | IAN-NE-017-PSP-REJECTED-NOT-VISIBLE-TO-THE-BUYER, IAN-SEG-01-BUYER-ONLY-GETS-BUYER-AUDIENCE-NOTIFICATIONS | NOT EXECUTED |
| TC_IAN_018 | Verify no PSP approval/rejection notification is raised if the admin action itself fails (e.g. system error) | IAN-NE-018-FAILED-ADMIN-ACTION-RAISES-NO-NOTIFICATION | NOT EXECUTED |
| TC_IAN_019 | Verify the Supplier and Buyer receive appropriate in-app notifications when the Supplier successfully raises a new invoice | IAN-DATA-01-INVOICE-RAISED-NOTIFIES-SUPPLIER-AND-BUYER, IAN-E2E-04-INVOICE-LIFECYCLE-NOTIFICATIONS-COME-IN-ORDER | Pass |
| TC_IAN_020 | Verify no new-invoice notification is raised if invoice creation fails validation | IAN-NE-020-INVALID-INVOICE-RAISES-NO-NOTIFICATION | NOT EXECUTED |
| TC_IAN_021 | Verify the Buyer receives an in-app notification once the invoice PDF is generated | IAN-DATA-02-BUYER-INVOICE-NOTIFICATION-ASKS-FOR-PAYMENT-BEFORE-THRESHOLD, IAN-E2E-04-INVOICE-LIFECYCLE-NOTIFICATIONS-COME-IN-ORDER | Pass |
| TC_IAN_022 | Verify the Buyer does NOT receive the 'Invoice Received' notification before PDF generation completes | IAN-NE-022-NO-INVOICE-RECEIVED-BEFORE-THE-PDF-IS-READY | NOT EXECUTED |
| TC_IAN_023 | Verify the Buyer receives an in-app notification when a manual invoice reminder/resend is triggered | IAN-DATA-03-BUYER-GETS-INVOICE-DUE-REMINDERS, IAN-DATA-28-REMINDER-NEVER-SAYS-A-NEGATIVE-NUMBER-OF-DAYS | Pass / known defect |
| TC_IAN_024 | Verify a reminder notification is NOT sent for an invoice that has already been fully paid/settled | IAN-DATA-04-NO-REMINDER-AFTER-AN-INVOICE-IS-FULLY-PAID | Pass |
| TC_IAN_025 | Verify the Buyer receives an in-app notification when the Supplier withdraws a pending invoice | IAN-DATA-05-WITHDRAWN-INVOICE-NOTIFIES-SUPPLIER-AND-BUYER | Pass |
| TC_IAN_026 | Verify an already-paid/settled invoice cannot be withdrawn, and no withdrawal notification is raised | IAN-NE-026-PAID-INVOICE-CANNOT-BE-WITHDRAWN | NOT EXECUTED |
| TC_IAN_027 | Verify the Supplier receives an in-app notification when the Buyer requests invoice rejection | IAN-DATA-06-REJECTION-REQUEST-NOTIFIES-SUPPLIER-AND-BUYER | Pass |
| TC_IAN_028 | Verify a Buyer cannot request rejection on an invoice that does not belong to them, and no notification is raised | IAN-NE-028-BUYER-CANNOT-REJECT-ANOTHER-BUYERS-INVOICE | NOT EXECUTED |
| TC_IAN_029 | Verify the Buyer (and/or Back Office) receives an in-app notification when the Supplier disputes a rejection request | IAN-DATA-07-DISPUTE-NOTIFIES-SUPPLIER-AND-BUYER | Pass |
| TC_IAN_030 | Verify a dispute cannot be raised, and no notification is sent, once the rejection has already been finalised | IAN-NE-030-DISPUTE-AFTER-FINAL-REJECTION-IS-BLOCKED | NOT EXECUTED |
| TC_IAN_031 | Verify the Supplier and Buyer receive in-app notifications when an invoice rejection is finalised | IAN-DATA-08-FINAL-REJECTION-NOTIFIES-SUPPLIER-AND-BUYER | Pass |
| TC_IAN_032 | Verify a Final Rejection notification is not raised again if the same invoice is reinstated and re-rejected using stale data | IAN-NE-032-STALE-REJECTION-DOES-NOT-REFIRE-FINAL-NOTICE | NOT EXECUTED |
| TC_IAN_033 | Verify the Buyer and Supplier receive in-app notifications when a withdrawn or rejected invoice is reinstated | IAN-NE-033-REINSTATE-NOTIFIES-BUYER-AND-SUPPLIER | NOT EXECUTED |
| TC_IAN_034 | Verify an invoice that was never withdrawn or rejected cannot be 'reinstated', and no notification is raised | IAN-NE-034-REINSTATE-ON-AN-ACTIVE-INVOICE-IS-BLOCKED | NOT EXECUTED |
| TC_IAN_035 | Verify the Supplier and Buyer receive in-app notifications when Back Office records an offline payment for an invoice | IAN-DATA-09-OFFLINE-PAYMENT-NOTIFIES-THE-SUPPLIER | Pass |
| TC_IAN_036 | Verify no offline-settlement notification is raised if the offline payment entry fails validation | IAN-NE-036-INVALID-OFFLINE-PAYMENT-RAISES-NO-NOTIFICATION | NOT EXECUTED |
| TC_IAN_037 | Verify the Supplier and Buyer receive in-app notifications when a payment succeeds via Geidea, bulk payment, or checkout | IAN-DATA-10-PAYMENT-NOTIFIES-SUPPLIER-AND-BUYER-WITH-THE-SAME-AMOUNT, IAN-DATA-11-PARTIAL-PAYMENT-SHOWS-THE-REMAINING-BALANCE, IAN-E2E-04-INVOICE-LIFECYCLE-NOTIFICATIONS-COME-IN-ORDER | Pass |
| TC_IAN_038 | Verify no 'Invoice Paid Successfully' notification is raised for a failed or declined payment attempt | IAN-DATA-12-FAILED-PAYMENT-RAISES-THE-FAILURE-NOTICE-NOT-A-PAID-NOTICE | Pass |
| TC_IAN_039 | Verify the Buyer receives an in-app notification when a payment attempt fails or is declined | IAN-DATA-13-BUYER-IS-TOLD-WHY-THE-PAYMENT-FAILED | Pass |
| TC_IAN_040 | Verify a successful payment retry after an initial failure raises 'Invoice Paid Successfully' and not a duplicate failure notification | IAN-DATA-14-RETRY-AFTER-A-FAILURE-GIVES-ONE-FAILED-AND-ONE-PAID | Pass |
| TC_IAN_041 | Verify a document expiry reminder notification is raised at each configured threshold (3/7/10/15/20/30 days) | IAN-DATA-18-DOCUMENT-REMINDER-IS-ONE-PER-DAY-AND-COUNTS-UP, IAN-DATA-19-DOCUMENT-REMINDER-NAMES-THE-DOCUMENT-AND-BUSINESS, IAN-NE-041-DOCUMENT-EXPIRY-REMINDER-AT-EACH-THRESHOLD | NOT EXECUTED |
| TC_IAN_042 | Verify no further expiry reminder is raised for a document that was renewed/replaced before its next threshold | IAN-NE-042-NO-REMINDER-FOR-A-RENEWED-DOCUMENT | NOT EXECUTED |
| TC_IAN_043 | Verify a deactivated administrator does NOT receive the document expiry reminder notification | IAN-NE-043-DEACTIVATED-ADMIN-GETS-NO-DOCUMENT-REMINDER | NOT EXECUTED |
| TC_IAN_044 | Verify the Buyer and Supplier both receive an in-app notification when a new buyer-supplier client relationship is created | IAN-DATA-15-SUPPLIER-ADDED-NOTIFIES-THE-BUYER-USER, IAN-DATA-16-SUPPLIER-ADDED-NOTIFICATION-NAMES-THE-SUPPLIER, IAN-DATA-17-SUPPLIER-SIDE-OF-AN-ADDED-SUPPLIER-IS-NOT-VISIBLE-TO-THE-BUYER | Pass / known defect |
| TC_IAN_045 | Verify no 'New Client Added' notification is raised if the relationship creation fails (e.g. duplicate mapping) | IAN-NE-045-DUPLICATE-SUPPLIER-RAISES-NO-NEW-CLIENT-NOTIFICATION | NOT EXECUTED |
| TC_IAN_046 | Verify the registered user and all active administrators receive an in-app notification when the Relationship Manager is reassigned | IAN-NE-046-RM-REASSIGNED-NOTIFIES-USER-AND-ADMINS | NOT EXECUTED |
| TC_IAN_047 | Verify a deactivated administrator does NOT receive the RM Reassignment notification | IAN-NE-047-DEACTIVATED-ADMIN-GETS-NO-RM-NOTIFICATION | NOT EXECUTED |
| TC_IAN_048 | Verify no RM Reassignment notification is raised if the reassignment request fails validation | IAN-NE-048-INVALID-RM-REASSIGNMENT-RAISES-NO-NOTIFICATION | NOT EXECUTED |
| TC_IAN_049 | Verify the ticket raiser receives an in-app notification when Admin updates the support ticket status | IAN-NE-049-TICKET-STATUS-CHANGE-NOTIFIES-THE-RAISER | NOT EXECUTED |
| TC_IAN_050 | Verify no ticket-status-update notification is raised if the ticket is saved without an actual status change | IAN-NE-050-TICKET-SAVE-WITHOUT-STATUS-CHANGE-RAISES-NOTHING | NOT EXECUTED |
| TC_IAN_051 | Verify the registered user and all active administrators receive an in-app notification when a scheduled report run completes | IAN-NE-051-SCHEDULED-REPORT-COMPLETE-NOTIFIES-USER-AND-ADMINS | NOT EXECUTED |
| TC_IAN_052 | Verify no 'report ready' in-app notification is raised if the scheduled report run fails | IAN-NE-052-FAILED-SCHEDULED-REPORT-RAISES-NO-READY-NOTIFICATION | NOT EXECUTED |
| TC_IAN_053 | Verify the notification bell icon displays an unread-count badge that increments as new notifications arrive | IAN-BADGE-01-BUYER-BADGE-MATCHES-THE-UNREAD-COUNT, IAN-BADGE-02-SUPPLIER-BADGE-MATCHES-THE-UNREAD-COUNT, IAN-BADGE-04-BADGE-SHOWS-ONE, IAN-BADGE-08-BADGE-INCREMENTS-WHEN-A-NEW-NOTIFICATION-ARRIVES, IAN-BELL-01-BUYER-BELL-IS-SHOWN-ON-THE-DASHBOARD, IAN-BELL-02-SUPPLIER-BELL-IS-SHOWN-ON-THE-DASHBOARD, IAN-DATA-22-BUYER-COUNTS-ADD-UP, IAN-DATA-23-SUPPLIER-COUNTS-ADD-UP, IAN-E2E-01-BUYER-READS-FILTERS-AND-CLEARS-NOTIFICATIONS, IAN-E2E-02-SUPPLIER-WORKS-THE-BELL-ACROSS-PAGES, IAN-E2E-03-REAL-BUYER-PANEL-MATCHES-THE-SERVER | Pass |
| TC_IAN_054 | Verify clicking the bell icon opens a notification centre listing notifications in reverse-chronological order | IAN-BELL-04-PANEL-OPENS-WITH-HEADING-AND-FILTERS, IAN-DATA-20-BUYER-LIST-IS-NEWEST-FIRST, IAN-DATA-21-SUPPLIER-LIST-IS-NEWEST-FIRST, IAN-E2E-01-BUYER-READS-FILTERS-AND-CLEARS-NOTIFICATIONS, IAN-E2E-03-REAL-BUYER-PANEL-MATCHES-THE-SERVER, IAN-PANEL-02-BUYER-LIST-IS-NEWEST-FIRST, IAN-PANEL-03-SUPPLIER-LIST-IS-NEWEST-FIRST | Pass |
| TC_IAN_055 | Verify clicking an individual notification marks it as read and decrements the unread badge count | IAN-E2E-01-BUYER-READS-FILTERS-AND-CLEARS-NOTIFICATIONS, IAN-E2E-02-SUPPLIER-WORKS-THE-BELL-ACROSS-PAGES, IAN-PANEL-04-UNREAD-ITEMS-HAVE-A-DOT-AND-READ-ITEMS-DO-NOT, IAN-READ-01-CLICK-MARKS-READ-AND-LOWERS-THE-BADGE, IAN-READ-02-CLICKING-A-READ-ITEM-KEEPS-THE-BADGE, IAN-READ-06-SERVER-ERROR-KEEPS-THE-NOTIFICATION-UNREAD, IAN-READ-07-DOUBLE-CLICK-LOWERS-THE-BADGE-ONCE, IAN-READ-11-READ-STATE-IS-KEPT-AFTER-A-REFRESH, IAN-READ-14-CLICK-KEEPS-THE-PANEL-OPEN | Pass |
| TC_IAN_056 | Verify clicking a notification deep-links the user to its relevant record | IAN-READ-13-CLICKING-A-NOTIFICATION-OPENS-ITS-RECORD | Pass / known defect |
| TC_IAN_057 | Verify a 'mark all as read' action (if available) clears the unread badge count for all listed notifications | IAN-E2E-01-BUYER-READS-FILTERS-AND-CLEARS-NOTIFICATIONS, IAN-READ-03-MARK-ALL-AS-READ-CLEARS-THE-BADGE, IAN-READ-04-MARK-ALL-LINK-APPEARS-ON-HOVER-OF-THE-MENU-ICON, IAN-READ-05-MARK-ALL-TWICE-STAYS-AT-ZERO, IAN-READ-12-MARK-ALL-IS-KEPT-AFTER-A-REFRESH | Pass |
| TC_IAN_058 | Verify read notifications remain visible in the notification centre for the expected retention period | IAN-NE-058-READ-NOTIFICATIONS-KEPT-FOR-THE-RETENTION-PERIOD | NOT EXECUTED |
| TC_IAN_059 | Verify new notifications appear in near-real-time without requiring a full page refresh | IAN-BADGE-08-BADGE-INCREMENTS-WHEN-A-NEW-NOTIFICATION-ARRIVES, IAN-PAGE-B11-BUYER-POLLING-CONTINUES-ON-OTHER-PAGES, IAN-PAGE-B12-BUYER-NEW-NOTIFICATION-ARRIVES-ON-ANOTHER-PAGE, IAN-POLL-01-LIST-IS-REFRESHED-EVERY-ABOUT-12-SECONDS, IAN-POLL-02-NEW-NOTIFICATION-APPEARS-IN-THE-OPEN-PANEL | Pass / known defect |
| TC_IAN_060 | Verify a Buyer-side user can never see a Supplier-only notification, and vice versa | IAN-SEG-01-BUYER-ONLY-GETS-BUYER-AUDIENCE-NOTIFICATIONS, IAN-SEG-02-SUPPLIER-ONLY-GETS-SUPPLIER-AUDIENCE-NOTIFICATIONS | Pass |
| TC_IAN_061 | Verify a user from one entity/tenant cannot see notifications belonging to a different, unrelated entity/tenant | IAN-ENT-01-CHANGING-ENTITY-SHOWS-THAT-ENTITYS-NOTIFICATIONS, IAN-ENT-02-LIST-IS-REQUESTED-FOR-THE-SIGNED-IN-ENTITY-ONLY, IAN-ENT-03-SUPPLIER-LIST-IS-REQUESTED-FOR-THE-SIGNED-IN-ENTITY-ONLY, IAN-SEG-03-EVERY-NOTIFICATION-BELONGS-TO-ONE-USER-AND-ONE-ENTITY, IAN-SEG-04-BUYER-CANNOT-READ-THE-SUPPLIERS-LIST, IAN-SEG-05-SUPPLIER-CANNOT-READ-THE-BUYERS-LIST | Pass |
| TC_IAN_062 | Verify no notification content displays 'undefined', 'NaN', or 'null' anywhere in the notification centre | IAN-DATA-24-BUYER-NOTIFICATIONS-ARE-WELL-FORMED-AND-UNIQUE, IAN-DATA-25-SUPPLIER-NOTIFICATIONS-ARE-WELL-FORMED-AND-UNIQUE, IAN-DATA-26-AMOUNTS-IN-RECENT-NOTIFICATIONS-USE-TWO-DECIMALS-AND-THOUSANDS-SEPARATORS, IAN-DATA-27-OLDER-AMOUNTS-ARE-WRITTEN-IN-THE-SAME-FORMAT, IAN-DATA-28-REMINDER-NEVER-SAYS-A-NEGATIVE-NUMBER-OF-DAYS, IAN-PANEL-10-BUYER-NO-UNDEFINED-NAN-NULL, IAN-PANEL-11-SUPPLIER-NO-UNDEFINED-NAN-NULL, IAN-PANEL-12-A-MESSAGE-WITHOUT-TEXT-IS-NOT-SHOWN-AS-NULL | Pass / known defect |
| TC_IAN_063 | Verify all active administrators receive the same administrative notifications (RM Reassignment, Document Expiry, Scheduled Report) consistently | IAN-NE-063-ALL-ACTIVE-ADMINS-GET-THE-SAME-ADMIN-NOTIFICATIONS | NOT EXECUTED |
| TC_IAN_064 | Verify administrator-scoped notifications respect entity/region scoping if configured, rather than always broadcasting platform-wide | IAN-NE-064-ADMIN-NOTIFICATIONS-RESPECT-REGION-SCOPE | NOT EXECUTED |

Manual cases without an executed script: 39 (all have a placeholder in `Not Executed/` with the reason).
Scripts with no manual case (page-level review, 46): IAN-BADGE-03-NO-BADGE-WHEN-EVERYTHING-IS-READ, IAN-BADGE-05-BADGE-SHOWS-99-AS-IS, IAN-BADGE-06-BADGE-SHOWS-99-PLUS-AT-100, IAN-BADGE-07-BADGE-COUNTS-ONLY-UNREAD, IAN-BADGE-09-ZERO-LIST-ZERO-COUNT-HAS-NO-BADGE, IAN-BELL-03-NO-BELL-ON-THE-SIGN-IN-PAGE, IAN-BELL-05-PANEL-CLOSES-ON-OUTSIDE-CLICK, IAN-BELL-06-BELL-CLICK-TOGGLES-THE-PANEL, IAN-MOB-01-BELL-IS-SHOWN-ON-A-PHONE-SCREEN, IAN-MOB-02-PANEL-FITS-A-PHONE-SCREEN, IAN-PAGE-B01-BUYER-PAY-INVOICES, IAN-PAGE-B02-BUYER-SUPPLIERS, IAN-PAGE-B03-BUYER-REPORTS, IAN-PAGE-B04-BUYER-ADMIN, IAN-PAGE-B05-BUYER-HELP, IAN-PAGE-B06-BUYER-ENTITY, IAN-PAGE-B07-BUYER-REFRESH-ON-PAY-INVOICES-KEEPS-THE-BELL, IAN-PAGE-B08-BUYER-REFRESH-ON-HELP-KEEPS-THE-BELL, IAN-PAGE-B09-BUYER-REFRESH-ON-DASHBOARD-KEEPS-THE-BELL, IAN-PAGE-B10-BUYER-BACK-BUTTON-KEEPS-THE-BELL, IAN-PAGE-S01-SUPPLIER-BUYERS, IAN-PAGE-S02-SUPPLIER-INVOICE, IAN-PAGE-S03-SUPPLIER-REPORTS, IAN-PAGE-S04-SUPPLIER-ADMIN, IAN-PAGE-S05-SUPPLIER-HELP, IAN-PAGE-S06-SUPPLIER-ENTITY, IAN-PAGE-S07-SUPPLIER-REFRESH-ON-INVOICE-KEEPS-THE-BELL, IAN-PAGE-S08-SUPPLIER-REFRESH-ON-ENTITY-KEEPS-THE-BELL, IAN-PANEL-01-EMPTY-STATE-SAYS-NO-NOTIFICATIONS-FOUND, IAN-PANEL-05-LONG-MESSAGE-WRAPS-INSIDE-THE-PANEL, IAN-PANEL-06-HTML-IN-A-MESSAGE-IS-SHOWN-AS-TEXT, IAN-PANEL-07-ARABIC-ACCENTS-AND-EMOJI-ARE-SHOWN-AS-SENT, IAN-PANEL-08-MANY-NOTIFICATIONS-SCROLL-INSIDE-THE-PANEL, IAN-PANEL-09-REPEATED-POLLS-DO-NOT-DUPLICATE-ITEMS, IAN-PANEL-13-LOAD-MORE-IS-HIDDEN-WHEN-THERE-IS-ONE-PAGE, IAN-PANEL-14-LOAD-MORE-ASKS-FOR-THE-NEXT-PAGE, IAN-PANEL-15-LOAD-MORE-DISAPPEARS-ON-THE-LAST-PAGE, IAN-PANEL-16-DARK-THEME-PANEL-IS-DARK, IAN-POLL-03-LIST-ERROR-DOES-NOT-BREAK-THE-PAGE, IAN-POLL-04-LIST-RECOVERS-AFTER-AN-ERROR, IAN-POLL-05-SLOW-LIST-DOES-NOT-BLOCK-THE-PAGE, IAN-POLL-06-COUNT-FROM-THE-SERVER-IS-SHOWN-AS-IS, IAN-READ-08-UNREAD-FILTER-SHOWS-ONLY-UNREAD, IAN-READ-09-ALL-FILTER-BRINGS-THE-READ-ONES-BACK, IAN-READ-10-UNREAD-FILTER-SURVIVES-THE-NEXT-POLL, IAN-READ-15-REAL-BUYER-CLICK-NEVER-CHANGES-UAT-DATA.
