# Buyer Help and Support Page — Test Cases

Module: **buyer-help-support** (Buyer portal: side menu **Help** with the tabs **FAQ**, **Terms & Conditions** and **Support** > **Raise Query** / **Query Status**)
Criticality: **Light** (help content and tickets; nothing here moves money).
Source of truth used: `knowledge/doc/Flexcap_Pro_Regression_Usermodule_Testcases 1.xlsx` tab "Buyer Help and Support Page" (54 manual cases, all mapped, never executed before) and the live UAT screens captured 2026-10-21 (locator map: `locator-maps/Buyer-Help-Support-Elements.md`).
**Same screens as the Supplier Help and Support Page.** The module was built from the Supplier module (`Supplier-Help-Support-TestCases.md`): the same scenarios, the buyer login and the buyer wording. Owner decisions taken for the supplier module (attachment is mandatory; a FAQ that cannot be closed is an issue) are carried over because it is the same product.
**Structure: one script per scenario.** 83 scripts: 54 manual cases (one script each) and 29 extra scenarios. 2 are NOT EXECUTED and sit in `specs/Buyer Help and Support Page/Not Executed/` (they need a second buyer user or a back-end change); 11 are `@known-defect`. Counts: 43 Positive, 23 Negative, 17 Edge.
Run: `npm run test -- --product=chrome --module="Buyer Help and Support Page" --no-ask=true` with **`WORKERS=1`** (the scenarios that log in again or log out end the one allowed session of the user, so they must not run next to others; a run takes about 10 minutes).
Account: Buyer from `.env` (`BUYER_EMAIL`, `BUYER_PASSWORD`, OTP is the UAT default 000000). One login is reused for the run.
**Data warning:** a support ticket cannot be deleted in UAT. Five scenarios raise a real ticket each (BHS-RQ-VALID-FORM-RAISES-TICKET, BHS-RQ-FORM-RESETS-AFTER-SUBMIT, BHS-E2E-RAISE-TICKET-FULL-FLOW, BHS-E2E-RAISE-THEN-VERIFY-IN-QUERY-STATUS and BHS-RQ-CONFIRMATION-MESSAGE-FORMAT or the shared ticket); scenarios that only need an existing ticket reuse the ticket raised earlier in the same run, and every other submit is blocked or answered locally. Tickets raised on 2026-10-21: BUSPAY000000037, TECAPI000000038, BUSPAY000000039, BUSTRA000000040, BUSINV000000041 and one more shared ticket per later run.

### TC-BHS-E2E-CHECK-TICKET-STATUS — From the Dashboard a user opens Help, Support, Query Status and sees "Your Queries" with tickets, statuses and dates
- Priority: High
- Type: Positive
- Preconditions: Signed in, on the Dashboard.
- Test Data: N/A
- Steps:
  1. Help > Support > Query Status.
- Expected Result: "Your Queries" lists the tickets with status and dates.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-E2E-CHECK-TICKET-STATUS.spec.ts`
- Notes: Manual: TC_E2E_04 Latest result: Passes.

### TC-BHS-E2E-FIND-ANSWER-VIA-FAQ — From the Dashboard a user opens Help, clicks a FAQ question and the answer expands below it
- Priority: High
- Type: Positive
- Preconditions: Signed in, on the Dashboard.
- Test Data: Question: "What is the threshold date..."
- Steps:
  1. Open Help from the sidebar.
  2. Click the question.
- Expected Result: The answer expands below the question.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-E2E-FIND-ANSWER-VIA-FAQ.spec.ts`
- Notes: Manual: TC_E2E_01 Latest result: Passes.

### TC-BHS-E2E-RAISE-THEN-VERIFY-IN-QUERY-STATUS — A ticket raised with distinctive values is in Query Status straight away with the same Subject, today's date and status ACTIVE
- Priority: High
- Type: Positive
- Preconditions: On Support > Raise Query. Creates ONE real ticket in UAT.
- Test Data: Business Query, "Payment Related Queries", unique Subject, distinct query, PDF.
- Steps:
  1. Raise the ticket.
  2. Go straight to Query Status.
  3. Find the ticket.
- Expected Result: It is listed at once with the same Subject, number, today's date and ACTIVE.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-E2E-RAISE-THEN-VERIFY-IN-QUERY-STATUS.spec.ts`
- Notes: Manual: TC_E2E_05. Query Type column not asserted (shows N/A: BHS-QS-QUERY-TYPE-COLUMN-SHOWS-TYPE). Latest result: Passes.

### TC-BHS-E2E-RAISE-TICKET-FULL-FLOW — From the Dashboard: Help, Support, Raise Query, Technical "Application Issue", Subject auto-fills, query, PNG attached, Send creates a Technical ticket
- Priority: High
- Type: Positive
- Preconditions: Signed in, on the Dashboard. Creates ONE real ticket in UAT.
- Test Data: Technical Query, "Application Issue", query "App is slow when loading invoices", PNG.
- Steps:
  1. Help > Support > Raise Query.
  2. Choose Technical and the type; the Subject fills in.
  3. Enter the query, attach a PNG.
  4. Send Request.
- Expected Result: Ticket created: ID TECAPI + 9 digits, "successfully raised by MILTON BUYERS".
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-E2E-RAISE-TICKET-FULL-FLOW.spec.ts`
- Notes: Manual: TC_E2E_03 Latest result: Passes.

### TC-BHS-E2E-REVIEW-LEGAL-TERMS — From the Dashboard a user opens Help, then Terms & Conditions, and sees the Terms and the Privacy Policy text
- Priority: High
- Type: Positive
- Preconditions: Signed in, on the Dashboard.
- Test Data: N/A
- Steps:
  1. Open Help.
  2. Open Terms & Conditions.
- Expected Result: Terms and Privacy Policy text is displayed.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-E2E-REVIEW-LEGAL-TERMS.spec.ts`
- Notes: Manual: TC_E2E_02 Latest result: Passes.

### TC-BHS-FAQ-ACCORDION-SINGLE-OPEN — Opening a question closes the previous one and the other questions stay visible
- Priority: High
- Type: Edge
- Preconditions: On Help, FAQ tab.
- Test Data: N/A
- Steps:
  1. Open question 1.
  2. Open question 2 without closing 1.
  3. Click questions quickly in a mixed order.
- Expected Result: Opening a question closes the previous one (one answer open at a time). All questions stay visible. Rapid clicking never leaves two open.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-FAQ-ACCORDION-SINGLE-OPEN.spec.ts`
- Notes: Manual: TC_FAQ_05. Manual TC_FAQ_05 left single/multi-open unconfirmed; UAT is single-open. Latest result: Passes.

### TC-BHS-FAQ-ALL-THREE-QA-PAIRS-DISPLAY — Each of the three documented questions expands to its own complete answer
- Priority: High
- Type: Positive
- Preconditions: On Help, FAQ tab.
- Test Data: The three documented questions.
- Steps:
  1. Open each question in turn.
  2. Read each answer.
- Expected Result: Each question shows its own complete answer (no truncation, ends like a sentence). The answers seen are recorded in the report.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-FAQ-ALL-THREE-QA-PAIRS-DISPLAY.spec.ts`
- Notes: Manual: TC_FAQ_03. The settlement answer is checked only for its topic; its exact wording was not documented. Latest result: Passes.

### TC-BHS-FAQ-ANSWERS-ARE-WRITTEN-FOR-BUYERS — The FAQ answers on the buyer’s Help page are not addressed to suppliers
- Priority: High
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI).
- Test Data: See the script (no ticket is raised)
- Steps:
  1. Open Help (FAQ tab) as the Buyer
  2. Open every FAQ question one after the other
  3. Read each answer
- Expected Result: The FAQ answers on the buyer’s Help page are not addressed to suppliers.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-FAQ-ANSWERS-ARE-WRITTEN-FOR-BUYERS.spec.ts`
- Notes: No manual case (extra, page-level gap review 2026-10-21).  Known defect: the script asserts the correct behaviour and fails until it is fixed. Latest result: Fails (known defect).

### TC-BHS-FAQ-COLLAPSE-OPEN-QUESTION — Clicking an open question again collapses its answer
- Priority: Medium
- Type: Positive
- Preconditions: On Help, FAQ tab.
- Test Data: N/A
- Steps:
  1. Open a question.
  2. Click the same question again.
- Expected Result: The answer hides again and the question returns to its collapsed look.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-FAQ-COLLAPSE-OPEN-QUESTION.spec.ts`
- Notes: Manual: TC_FAQ_04. KNOWN DEFECT in UAT: clicking an open question does not collapse it; only opening another question closes it. Latest result: Fails (known defect).

### TC-BHS-FAQ-EMPTY-STATE-MESSAGE — An empty FAQ list shows an empty-state message instead of a blank tab
- Priority: Low
- Type: Negative
- Preconditions: A FAQ list with no entries.
- Test Data: No FAQ entries
- Steps:
  1. Open the FAQ tab.
- Expected Result: An empty-state message is shown instead of a blank tab.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/Not Executed/BHS-FAQ-EMPTY-STATE-MESSAGE.spec.ts`
- Notes: Manual: TC_FAQ_07. BLOCKED: needs the FAQ content removed in the back end. Script is a fixme placeholder. Latest result: Not executed.

### TC-BHS-FAQ-EXPAND-SHOWS-CORRECT-ANSWER — Clicking "How do I submit an invoice?" reveals the documented answer text
- Priority: High
- Type: Positive
- Preconditions: On Help, FAQ tab.
- Test Data: Question: "How do I submit an invoice?"
- Steps:
  1. Click the question.
- Expected Result: The answer opens below it: invoices can be submitted by bulk CSV upload or manually via the portal, with the CSV and manual options explained.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-FAQ-EXPAND-SHOWS-CORRECT-ANSWER.spec.ts`
- Notes: Manual: TC_FAQ_02 Latest result: Passes.

### TC-BHS-FAQ-OTHER-QUESTIONS-STAY-VISIBLE — While one answer is open the other questions stay visible, collapsed, in the list
- Priority: Low
- Type: Positive
- Preconditions: On Help, FAQ tab.
- Test Data: N/A
- Steps:
  1. Open each question in turn and look at the other two.
- Expected Result: The other questions stay on screen in their collapsed state; none is hidden or pushed off screen.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-FAQ-OTHER-QUESTIONS-STAY-VISIBLE.spec.ts`
- Notes: Manual: TC_FAQ_06 Latest result: Passes.

### TC-BHS-FAQ-QUESTION-OPENS-WITH-THE-ENTER-KEY — A FAQ question can be opened from the keyboard (Enter) and Tab moves to the next question
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI).
- Test Data: See the script (no ticket is raised)
- Steps:
  1. Open Help (FAQ tab)
  2. Focus the first question with the keyboard and press Enter
  3. Press Tab
- Expected Result: A FAQ question can be opened from the keyboard (Enter) and Tab moves to the next question.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-FAQ-QUESTION-OPENS-WITH-THE-ENTER-KEY.spec.ts`
- Notes: No manual case (extra, page-level gap review 2026-10-21). LIVE: Enter opens the focused question and sets aria-expanded; Tab moves on to the next question button. Latest result: Passes.

### TC-BHS-FAQ-TAB-SHOWS-ACCORDION-LIST — FAQ tab shows the accordion list with every question collapsed and a chevron
- Priority: High
- Type: Positive
- Preconditions: Signed in, on Help.
- Test Data: N/A
- Steps:
  1. Open Help.
  2. Look at the FAQ tab.
- Expected Result: FAQ is the active tab; "Frequently Asked Question" shows three questions, all collapsed, each with a chevron.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-FAQ-TAB-SHOWS-ACCORDION-LIST.spec.ts`
- Notes: Manual: TC_FAQ_01 Latest result: Passes.

### TC-BHS-HDR-CURRENCY-MENU-OFFERS-AED-ONLY — The currency button on the Help page lists AED as the only currency
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI).
- Test Data: See the script (no ticket is raised)
- Steps:
  1. Open Help
  2. Click the currency button in the header
  3. Read the list
- Expected Result: The currency button on the Help page lists AED as the only currency.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-HDR-CURRENCY-MENU-OFFERS-AED-ONLY.spec.ts`
- Notes: No manual case (extra, page-level gap review 2026-10-21).  Latest result: Passes.

### TC-BHS-NAV-OTHER-MENUS-UNAFFECTED — After using Help every other sidebar menu still opens its page and Help can be opened again
- Priority: High
- Type: Positive
- Preconditions: Signed in. A draft is typed in Raise Query and left unsent.
- Test Data: N/A
- Steps:
  1. Open each sidebar menu: Buyers, Invoice, Reports, Admin, Entity, Dashboard.
  2. Return to Help.
- Expected Result: Every menu opens its page with no error text; Help opens again with its tabs and is highlighted in the sidebar.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-NAV-OTHER-MENUS-UNAFFECTED.spec.ts`
- Notes: Regression: other menus after using Help Latest result: Passes.

### TC-BHS-NAV-REFRESH-AND-BACK-ON-HELP — Refresh keeps the user signed in on Help; Back and Forward between Help and the Dashboard work
- Priority: Medium
- Type: Edge
- Preconditions: Signed in.
- Test Data: N/A
- Steps:
  1. Refresh on Query Status.
  2. Go to the Dashboard and press Back, then Forward.
  3. Open /help directly.
- Expected Result: The user stays signed in; Help always opens on FAQ; Back returns to Help, Forward to the Dashboard.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-NAV-REFRESH-AND-BACK-ON-HELP.spec.ts`
- Notes: Refresh, Back and Forward Latest result: Passes.

### TC-BHS-NAV-SIGNIN-TO-HELP-FLOW — Sign In, OTP, entity selection and Dashboard lead to the Help page with its tabs working
- Priority: High
- Type: Positive
- Preconditions: Signed out. Uses its own fresh login.
- Test Data: Supplier from .env, OTP 000000, entity "MILTON BUYERS DUBAI".
- Steps:
  1. Sign in with email and password.
  2. Enter the OTP.
  3. Pick the entity and confirm.
  4. On the Dashboard open Help.
  5. Open FAQ, Terms & Conditions and Support.
- Expected Result: Each step succeeds; Help opens on FAQ with three questions; the other two tabs show their content.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-NAV-SIGNIN-TO-HELP-FLOW.spec.ts`
- Notes: Flow from the brief: Sign In > OTP > entity > Dashboard > Help. Critical regression flow. Latest result: Passes.

### TC-BHS-QS-DATES-AND-STATUSES-VALID — Every ticket shows a real Query Date in dd-Mon-yyyy that is not in the future and a known Status
- Priority: Medium
- Type: Edge
- Preconditions: On Support > Query Status.
- Test Data: Every listed ticket.
- Steps:
  1. Read Query Date and Status of each row.
- Expected Result: Dates are real dates in dd-Mon-yyyy, not in the future. Status is a known value. (Numbers: BHS-QS-TICKET-NUMBERS-UNIQUE-AND-INCREASING.)
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-QS-DATES-AND-STATUSES-VALID.spec.ts`
- Notes: Extra (beyond the manual list): data quality of dates and statuses Latest result: Passes.

### TC-BHS-QS-DOWNLOAD-ACTION — The Download icon on a ticket row downloads a non-empty file
- Priority: Medium
- Type: Positive
- Preconditions: On Support > Query Status.
- Test Data: First ticket row.
- Steps:
  1. Click the Download icon on the first row.
- Expected Result: A non-empty file downloads and no error pop-up appears.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-QS-DOWNLOAD-ACTION.spec.ts`
- Notes: Manual: TC_QSTATUS_05 (live Action is a Download icon, not View) Latest result: Passes.

### TC-BHS-QS-DOWNLOAD-FILENAME-MATCHES-ATTACHMENT — The downloaded file is the one attached to the ticket, with its own file name
- Priority: Medium
- Type: Negative
- Preconditions: On Support > Query Status. Uses the ticket raised earlier in the run (one is raised if none exists).
- Test Data: Ticket attached with bhs-clean.pdf.
- Steps:
  1. Click Download on that ticket.
- Expected Result: The downloaded file is named bhs-clean.pdf, the one attached.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-QS-DOWNLOAD-FILENAME-MATCHES-ATTACHMENT.spec.ts`
- Notes: New. KNOWN DEFECT in UAT: every ticket downloads "invoice.pdf". Latest result: Fails (known defect).

### TC-BHS-QS-EMPTY-STATE-NO-TICKETS — Query Status shows a clear empty-state message when the user has raised no tickets
- Priority: Medium
- Type: Negative
- Preconditions: A buyer user who never raised a ticket.
- Test Data: N/A
- Steps:
  1. Open Query Status.
- Expected Result: A clear empty-state message appears, not a blank grid.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-QS-EMPTY-STATE-NO-TICKETS.spec.ts`
- Notes: Manual: TC_QSTATUS_06. The ticket list is answered EMPTY locally (nothing is written): the buyer account has tickets that cannot be deleted. Live before the first ticket (2026-10-21): "No Tickets has been raised." (OQ-BHS-2). Latest result: Passes.

### TC-BHS-QS-FAILING-TICKET-LIST-SHOWS-AN-ERROR — When the ticket list cannot be loaded Query Status shows an error, not "No Tickets has been raised"
- Priority: High
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI).
- Test Data: See the script (no ticket is raised)
- Steps:
  1. Make the ticket list request fail with HTTP 500 (simulated locally, nothing is written)
  2. Open Help, Support, Query Status
  3. Read the page
- Expected Result: When the ticket list cannot be loaded Query Status shows an error, not "No Tickets has been raised".
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-QS-FAILING-TICKET-LIST-SHOWS-AN-ERROR.spec.ts`
- Notes: No manual case (extra, page-level gap review 2026-10-21). Provisional tag: the failure is simulated locally (HTTP 500); removed again if the page does show an error. Known defect: the script asserts the correct behaviour and fails until it is fixed. Latest result: Fails (known defect).

### TC-BHS-QS-GRID-COLUMNS-AND-ROWS — Query Status shows all eight documented columns and complete rows (status badge, empty remarks shown as a dash, download action)
- Priority: High
- Type: Positive
- Preconditions: On Support > Query Status. The entity has raised tickets.
- Test Data: N/A
- Steps:
  1. Open Query Status.
  2. Read the column headings and every row.
- Expected Result: Columns in order: Ticket No., Query Type, Subject, Query Date, Status, Remarks, Expected Resolution Date, Action. Every row has 8 cells, a status badge, a Download action and a non-blank Remarks value.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-QS-GRID-COLUMNS-AND-ROWS.spec.ts`
- Notes: Manual: TC_QSTATUS_01 Latest result: Passes.

### TC-BHS-QS-NEW-TICKET-ACTIVE-WITH-TODAYS-DATE — A newly raised ticket shows status ACTIVE and today's date as its Query Date
- Priority: High
- Type: Positive
- Preconditions: A ticket raised earlier in the run.
- Test Data: That ticket.
- Steps:
  1. Open Query Status.
  2. Read the ticket's Query Date and Status.
- Expected Result: Status ACTIVE and Query Date is today.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-QS-NEW-TICKET-ACTIVE-WITH-TODAYS-DATE.spec.ts`
- Notes: Manual: TC_QSTATUS_03. Status reads ACTIVE (manual: OPEN). Latest result: Passes.

### TC-BHS-QS-OTHER-ENTITY-TICKETS-NOT-VISIBLE — One user's tickets are not visible to another user
- Priority: High
- Type: Negative
- Preconditions: Two separate supplier users.
- Test Data: N/A
- Steps:
  1. Raise a ticket as user A.
  2. View Query Status as user B.
- Expected Result: User B does not see user A's ticket.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/Not Executed/BHS-QS-OTHER-ENTITY-TICKETS-NOT-VISIBLE.spec.ts`
- Notes: Manual: TC_QSTATUS_02. BLOCKED: needs a second buyer user (entities of one user share the list). Script is a fixme placeholder. Latest result: Not executed.

### TC-BHS-QS-QUERY-TYPE-COLUMN-SHOWS-TYPE — The Query Type column shows the type each ticket was raised with, not N/A
- Priority: High
- Type: Negative
- Preconditions: On Support > Query Status.
- Test Data: Every listed ticket.
- Steps:
  1. Read the Query Type cell of each row.
- Expected Result: Each ticket shows the type it was raised with.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-QS-QUERY-TYPE-COLUMN-SHOWS-TYPE.spec.ts`
- Notes: Manual: TC_QSTATUS_07 (N/A question). KNOWN DEFECT in UAT: every row shows N/A; older tickets show the type under Subject. Latest result: Fails (known defect).

### TC-BHS-QS-REMARKS-AND-EXPECTED-DATE-DEFAULT — A ticket with no support action shows "-" in Remarks and a blank or "-" Expected Resolution Date
- Priority: Medium
- Type: Positive
- Preconditions: A ticket raised earlier in the run.
- Test Data: That ticket.
- Steps:
  1. Open Query Status.
  2. Read Remarks and Expected Resolution Date.
- Expected Result: Remarks shows "-"; Expected Resolution Date is blank or "-".
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-QS-REMARKS-AND-EXPECTED-DATE-DEFAULT.spec.ts`
- Notes: Manual: TC_QSTATUS_04 Latest result: Passes.

### TC-BHS-QS-TICKET-NUMBERS-UNIQUE-AND-INCREASING — Ticket numbers are unique and increase down the list, and the ticket raised in this run is listed
- Priority: Low
- Type: Positive
- Preconditions: A ticket raised earlier in the run.
- Test Data: The listed tickets.
- Steps:
  1. Open Query Status.
  2. Read every Ticket No.
- Expected Result: Numbers are unique and increase down the list; the ticket raised in this run has the highest number.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-QS-TICKET-NUMBERS-UNIQUE-AND-INCREASING.spec.ts`
- Notes: Manual: TC_QSTATUS_08. Gaps are normal (the sequence is shared); only order and uniqueness are checked. Latest result: Passes.

### TC-BHS-RESP-HELP-AND-RAISE-QUERY-FIT-A-PHONE-SCREEN — On a 390 x 844 screen the Help page and the Raise Query form do not scroll sideways
- Priority: Medium
- Type: Edge
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI).
- Test Data: See the script (no ticket is raised)
- Steps:
  1. Open Help on a 390 x 844 screen
  2. Open Support, Raise Query
  3. Check for sideways scrolling
- Expected Result: On a 390 x 844 screen the Help page and the Raise Query form do not scroll sideways.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-RESP-HELP-AND-RAISE-QUERY-FIT-A-PHONE-SCREEN.spec.ts`
- Notes: No manual case (extra, page-level gap review 2026-10-21).  Latest result: Passes.

### TC-BHS-RQ-ACCENTS-ARABIC-AND-EMOJI-ARE-ACCEPTED-AND-COUNTED — Accented letters, Arabic and an emoji are accepted in Subject and query and the counters count them
- Priority: Medium
- Type: Edge
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI).
- Test Data: See the script (no ticket is raised)
- Steps:
  1. On Raise Query type accented letters, Arabic and an emoji in the Subject and the query
  2. Read the boxes and the two counters
- Expected Result: Accented letters, Arabic and an emoji are accepted in Subject and query and the counters count them.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-RQ-ACCENTS-ARABIC-AND-EMOJI-ARE-ACCEPTED-AND-COUNTED.spec.ts`
- Notes: No manual case (extra, page-level gap review 2026-10-21).  Latest result: Passes.

### TC-BHS-RQ-ATTACHMENT-REQUIRED — A ticket cannot be raised without an attachment: the file upload is mandatory
- Priority: High
- Type: Negative
- Preconditions: On Support > Raise Query.
- Test Data: Subject and query filled, no file.
- Steps:
  1. With type "Others", fill Subject and query and press Send Request.
  2. Choose "Bank Account Update", fill the fields again and try Send Request.
- Expected Result: "Attachment is required." appears (Others); Send Request is disabled for a chosen type. No ticket request reaches the server.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-RQ-ATTACHMENT-REQUIRED.spec.ts`
- Notes: Manual: TC_UPLOAD_03 (corrected 2026-10-13: the attachment is mandatory). Owner decision 2026-10-13: the file upload is NOT optional. Manual case TC_UPLOAD_03 was corrected in the Excel manual suite the same day (it used to say optional); TC_RQFLOW_04, TC_E2E_03 and TC_E2E_05 now include an attachment. Remaining oddity: OBS-001 (Send is enabled for "Others" without a file but disabled for other types). Latest result: Passes.

### TC-BHS-RQ-AUTOFILLED-SUBJECT-STAYS-EDITABLE — After the Subject is auto-filled from the query type it accepts manual edits and keeps them
- Priority: Medium
- Type: Positive
- Preconditions: On Support > Raise Query.
- Test Data: Type "Card Update/Card Queries", then a custom Subject.
- Steps:
  1. Choose the type.
  2. Edit the Subject text by hand.
  3. Move focus to the query box.
- Expected Result: The Subject accepts edits and keeps them; the counter follows.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-RQ-AUTOFILLED-SUBJECT-STAYS-EDITABLE.spec.ts`
- Notes: Manual: TC_RQFLOW_03 Latest result: Passes.

### TC-BHS-RQ-BOTH-COUNTERS-INDEPENDENT-LIVE — The Subject and query counters are both shown and each updates independently while typing
- Priority: Medium
- Type: Positive
- Preconditions: On Support > Raise Query.
- Test Data: Subject "Hello again", query "Query text here".
- Steps:
  1. Type in Subject, then the query, then Subject again, then delete in the query.
- Expected Result: Both counters are always visible and each changes only with its own field.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-RQ-BOTH-COUNTERS-INDEPENDENT-LIVE.spec.ts`
- Notes: Manual: TC_NOTIF_03 Latest result: Passes.

### TC-BHS-RQ-CONFIRMATION-MESSAGE-FORMAT — The success message follows the exact format "Ticket with ID: <TicketID> successfully raised by <Entity Name>"
- Priority: High
- Type: Positive
- Preconditions: A ticket raised earlier in the run.
- Test Data: That ticket's confirmation.
- Steps:
  1. Read the confirmation text captured when it was raised.
- Expected Result: Exactly "Ticket with ID: <TicketID> successfully raised by <Entity Name>" (six letters + nine digits; MILTON BUYERS).
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-RQ-CONFIRMATION-MESSAGE-FORMAT.spec.ts`
- Notes: Manual: TC_NOTIF_02 Latest result: Passes.

### TC-BHS-RQ-DOUBLE-CLICK-SEND — Double-clicking Send Request sends one request and creates exactly one ticket
- Priority: High
- Type: Edge
- Preconditions: On Support > Raise Query. Creates ONE real ticket in UAT.
- Test Data: Payment Related Queries, unique Subject "SHS DBL <stamp>", PDF.
- Steps:
  1. Fill the form and attach a PDF.
  2. Double-click Send Request.
  3. Open Query Status.
- Expected Result: Exactly one ticket request is sent and exactly one ticket exists with that Subject.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-RQ-DOUBLE-CLICK-SEND.spec.ts`
- Notes: Duplicate submission. If a second ticket appears, the scenario fails (and a stray ticket remains in UAT). Latest result: Passes.

### TC-BHS-RQ-FORM-RESETS-AFTER-SUBMIT — After a successful send the Raise Query form is cleared (type, Subject, query, file, counters, Send)
- Priority: Low
- Type: Positive
- Preconditions: On Support > Raise Query. Creates ONE real ticket in UAT.
- Test Data: Business Query, "Transaction Error", unique Subject, PDF.
- Steps:
  1. Raise a ticket.
  2. Close the confirmation.
  3. Look at the form.
- Expected Result: Type back to Others, Subject, query and file empty, counters 0/50 and 0/250, Send disabled, Business selected.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-RQ-FORM-RESETS-AFTER-SUBMIT.spec.ts`
- Notes: Manual: TC_RQFLOW_06 Latest result: Passes.

### TC-BHS-RQ-LINE-BREAKS-IN-THE-QUERY-ARE-KEPT — A line break typed in the query stays a line break
- Priority: High
- Type: Edge
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI).
- Test Data: See the script (no ticket is raised)
- Steps:
  1. On Raise Query type "line1", press Enter and type "line2" in the query
  2. Read the box
- Expected Result: A line break typed in the query stays a line break.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-RQ-LINE-BREAKS-IN-THE-QUERY-ARE-KEPT.spec.ts`
- Notes: No manual case (extra, page-level gap review 2026-10-21). VERIFIED 2026-10-21: "line1" + Enter + "line2" becomes "line1 line2" in the box (OQ-BHS-3). Known defect: the script asserts the correct behaviour and fails until it is fixed. Latest result: Fails (known defect).

### TC-BHS-RQ-LONG-FILE-NAME-IS-ACCEPTED-OR-EXPLAINED — A valid PDF with a 120-character file name is attached or refused with a message that names the real reason
- Priority: Medium
- Type: Edge
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI).
- Test Data: See the script (no ticket is raised)
- Steps:
  1. On Raise Query attach a valid PDF whose name has 120 characters
  2. Wait for the scan, then read the file box and any message
- Expected Result: A valid PDF with a 120-character file name is attached or refused with a message that names the real reason.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-RQ-LONG-FILE-NAME-IS-ACCEPTED-OR-EXPLAINED.spec.ts`
- Notes: No manual case (extra, page-level gap review 2026-10-21). A first probe was refused with "File content does not match an accepted document type or contains malware."; the script run attached the file, so this was not reproduced (the scan service is rate-limited and the helper waits it out). Latest result: Passes.

### TC-BHS-RQ-NETWORK-FAILURE-ON-SEND — When the connection drops during Send Request no success is shown, the typed data is kept and the user is told something went wrong
- Priority: High
- Type: Negative
- Preconditions: On Support > Raise Query.
- Test Data: Ticket call aborted by the test (connection reset).
- Steps:
  1. Fill the form and attach a PDF.
  2. Press Send Request while the call fails.
- Expected Result: No success message. Typed Subject and query are kept for a retry. The user is told something went wrong.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-RQ-NETWORK-FAILURE-ON-SEND.spec.ts`
- Notes: Failed submission: network. No ticket can be created: the call never reaches the server. Latest result: Passes.

### TC-BHS-RQ-NEW-TICKET-APPEARS-IN-QUERY-STATUS — A newly raised ticket appears in the Query Status grid, once, with its Ticket No. and Subject
- Priority: High
- Type: Positive
- Preconditions: A ticket raised earlier in the run (one is raised if none exists).
- Test Data: That ticket.
- Steps:
  1. Open Query Status.
  2. Find the ticket by its Subject.
- Expected Result: Listed once with Ticket No. = the numeric part of the ID and the Subject. (Status and date: BHS-QS-NEW-TICKET-ACTIVE-WITH-TODAYS-DATE.)
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-RQ-NEW-TICKET-APPEARS-IN-QUERY-STATUS.spec.ts`
- Notes: Manual: TC_RQFLOW_05. Status reads ACTIVE (manual: OPEN). Latest result: Passes.

### TC-BHS-RQ-ONLY-ONE-QUERY-TYPE-ACTIVE — Choosing a second query type replaces the first; only one type and one category are active
- Priority: Medium
- Type: Negative
- Preconditions: On Support > Raise Query.
- Test Data: Bank Account Update, then Transaction Error.
- Steps:
  1. Choose one type.
  2. Choose a different type.
  3. Switch category.
- Expected Result: The second type replaces the first; only one type and one category are active.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-RQ-ONLY-ONE-QUERY-TYPE-ACTIVE.spec.ts`
- Notes: Manual: TC_QTYPE_03 Latest result: Passes.

### TC-BHS-RQ-QUERY-250-CHARACTER-LIMIT — The query accepts 249 and 250 characters and stops at 250 when 251 or 300 are entered
- Priority: High
- Type: Edge
- Preconditions: On Support > Raise Query.
- Test Data: Query of 249, 250, 251 and 300 characters.
- Steps:
  1. Enter each length.
  2. Read the counter.
- Expected Result: 249 and 250 are accepted; 251 and 300 stop at 250; the counter never passes 250/250.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-RQ-QUERY-250-CHARACTER-LIMIT.spec.ts`
- Notes: Manual: TC_QUERY_02 Latest result: Passes.

### TC-BHS-RQ-QUERY-COUNTER-LIVE — The query character counter shows 20/250 for a 20-character text and updates as characters are typed and deleted
- Priority: High
- Type: Positive
- Preconditions: On Support > Raise Query.
- Test Data: 20-character text.
- Steps:
  1. Type 20 characters.
  2. Type three more, delete one, clear.
- Expected Result: Counter reads 20/250, 23/250, 22/250 and 0/250, following every change.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-RQ-QUERY-COUNTER-LIVE.spec.ts`
- Notes: Manual: TC_QUERY_01 Latest result: Passes.

### TC-BHS-RQ-QUERY-INJECTION-SAFE — Script, SQL, template and unicode text in the query runs nothing, is not rendered as markup and is sent as plain data
- Priority: High
- Type: Negative
- Preconditions: On Support > Raise Query.
- Test Data: Script, SQL, broken-image markup, template strings, accented text, Arabic and emoji.
- Steps:
  1. Type each into the query.
  2. Attach a PDF and press Send (captured and aborted).
- Expected Result: No script runs, no markup is rendered, the request body is well formed.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-RQ-QUERY-INJECTION-SAFE.spec.ts`
- Notes: Manual: TC_QUERY_04. No ticket can be created: the call is aborted by the test. Latest result: Passes.

### TC-BHS-RQ-QUERY-LEADING-TRAILING-SPACES-TRIMMED — A query with leading and trailing spaces is trimmed (or flagged) before it is sent, like the Subject
- Priority: Low
- Type: Edge
- Preconditions: On Support > Raise Query.
- Test Data: Subject "  Spaces check  ", query "   sample query   ", PDF.
- Steps:
  1. Fill the form and attach a PDF.
  2. Press Send (captured and aborted).
- Expected Result: The padded text is trimmed before sending, or the form flags it.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-RQ-QUERY-LEADING-TRAILING-SPACES-TRIMMED.spec.ts`
- Notes: Manual: TC_QUERY_05. No ticket can be created: the call is aborted by the test. Latest result: Fails (known defect).

### TC-BHS-RQ-QUERY-MANDATORY — Clearing the query shows "Message is required.", keeps Send disabled and sends no ticket
- Priority: High
- Type: Negative
- Preconditions: On Support > Raise Query.
- Test Data: Empty query, valid Subject.
- Steps:
  1. Fill both, then clear the query.
  2. Try Send Request.
- Expected Result: "Message is required." shows, Send is disabled, no ticket request is sent.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-RQ-QUERY-MANDATORY.spec.ts`
- Notes: Manual: TC_QUERY_03 Latest result: Passes.

### TC-BHS-RQ-QUERY-TYPE-ALWAYS-SELECTED — Query Type always has a selection and the list has no blank entry, so it can never be left empty
- Priority: High
- Type: Negative
- Preconditions: On Support > Raise Query.
- Test Data: N/A
- Steps:
  1. Look at the type field in both categories.
  2. Open each list.
- Expected Result: A type is always preselected (Others / Login Issue) and no list has a blank entry, so Query Type can never be empty; Send is disabled until the form is valid.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-RQ-QUERY-TYPE-ALWAYS-SELECTED.spec.ts`
- Notes: Manual: TC_QTYPE_02 (expects "Query Type is required"; live: cannot be left empty). Live behaviour differs from the manual case: there is no "required" message because the field cannot be empty. Latest result: Passes.

### TC-BHS-RQ-QUERY-TYPE-OPTIONS — Business and Technical categories list exactly their documented query types, each with its own default
- Priority: High
- Type: Positive
- Preconditions: On Support > Raise Query.
- Test Data: Business: Others, Bank Account Update, Card Update/Card Queries, Transaction Error, Invoice Related Queries, Payment Related Queries, Invoices Statement. Technical: Login Issue, Application Slowness, Application Issue, Change in Supplier Admin / Buyer Admin.
- Steps:
  1. Open the type list under Business Query.
  2. Switch to Technical Query and open its list.
  3. Switch back to Business Query.
- Expected Result: Each category lists exactly its documented types in order. Defaults are Others (Business) and Login Issue (Technical); switching back restores Others.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-RQ-QUERY-TYPE-OPTIONS.spec.ts`
- Notes: Manual: TC_QTYPE_01 (live app splits types into Business and Technical). Resolves the manual note that the full list was not confirmed. Latest result: Passes.

### TC-BHS-RQ-RAISE-QUERY-OPENS-EMPTY-WITH-SEND-DISABLED — Raise Query opens with type Others, empty Subject and query, counters at 0 and Send Request disabled
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI).
- Test Data: See the script (no ticket is raised)
- Steps:
  1. Open Help, Support, Raise Query
  2. Read the type, Subject, query, counters, file box and Send Request
- Expected Result: Raise Query opens with type Others, empty Subject and query, counters at 0 and Send Request disabled.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-RQ-RAISE-QUERY-OPENS-EMPTY-WITH-SEND-DISABLED.spec.ts`
- Notes: No manual case (extra, page-level gap review 2026-10-21). LIVE: the Support tab itself opens on Query Status; Raise Query is chosen from the sub-tabs. Latest result: Passes.

### TC-BHS-RQ-REFRESH-AND-TAB-SWITCH-STATE — A refresh or a tab switch in the middle of a draft leaves a usable, consistent Raise Query form
- Priority: Medium
- Type: Edge
- Preconditions: On Support > Raise Query.
- Test Data: Draft Subject, query and a PDF.
- Steps:
  1. Switch to Query Status and back.
  2. Switch to FAQ and back to Raise Query.
  3. Refresh the browser.
  4. Type into the form.
- Expected Result: Counters always match the fields. After refresh the Help page returns to FAQ and the form starts empty and works.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-RQ-REFRESH-AND-TAB-SWITCH-STATE.spec.ts`
- Notes: Refresh and tab switching mid-draft Latest result: Passes.

### TC-BHS-RQ-SERVER-ERROR-ON-SEND — When the server answers 500 to Send Request no success is shown, the typed data is kept and a friendly error appears
- Priority: High
- Type: Negative
- Preconditions: On Support > Raise Query.
- Test Data: Ticket call answered with HTTP 500 by the test.
- Steps:
  1. Fill the form and attach a PDF.
  2. Press Send Request while the server fails.
- Expected Result: No success message, data kept, a friendly error shown, no raw stack trace or technical text.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-RQ-SERVER-ERROR-ON-SEND.spec.ts`
- Notes: Failed submission: server error. No ticket can be created: the response is replaced by the test. Latest result: Passes.

### TC-BHS-RQ-SUBJECT-50-CHARACTER-LIMIT — The Subject accepts 49 and 50 characters and stops at 50 when 51 or 55 are entered
- Priority: High
- Type: Edge
- Preconditions: On Support > Raise Query.
- Test Data: Subject of 49, 50, 51 and 55 characters (also typed key by key).
- Steps:
  1. Enter each length.
  2. Read the counter.
- Expected Result: 49 and 50 are accepted; 51 and 55 stop at 50; the counter never passes 50/50.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-RQ-SUBJECT-50-CHARACTER-LIMIT.spec.ts`
- Notes: Manual: TC_SUBJECT_02 Latest result: Passes.

### TC-BHS-RQ-SUBJECT-COUNTER-LIVE — The Subject character counter shows 24/50 for "Card Update/Card Queries" and updates as characters are typed and deleted
- Priority: High
- Type: Positive
- Preconditions: On Support > Raise Query.
- Test Data: "Card Update/Card Queries" (24 characters).
- Steps:
  1. Choose the type.
  2. Type three characters, delete two, clear the field.
- Expected Result: Counter reads 24/50, then 27/50, 25/50 and 0/50, following every change.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-RQ-SUBJECT-COUNTER-LIVE.spec.ts`
- Notes: Manual: TC_SUBJECT_01 Latest result: Passes.

### TC-BHS-RQ-SUBJECT-INJECTION-SAFE — Script and SQL strings in the Subject run nothing, are not rendered as markup and are sent as plain data
- Priority: High
- Type: Negative
- Preconditions: On Support > Raise Query.
- Test Data: <script>alert(1)</script>, a SQL string, broken-image markup.
- Steps:
  1. Type each into the Subject.
  2. Fill the rest, attach a PDF and press Send (the request is captured and aborted).
- Expected Result: No script runs, no markup is rendered, the request body is well formed (escaped).
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-RQ-SUBJECT-INJECTION-SAFE.spec.ts`
- Notes: Manual: TC_SUBJECT_04. No ticket can be created: the call is aborted by the test. Latest result: Passes.

### TC-BHS-RQ-SUBJECT-MANDATORY — Clearing the Subject shows "Subject is required.", keeps Send disabled and sends no ticket
- Priority: High
- Type: Negative
- Preconditions: On Support > Raise Query.
- Test Data: Empty Subject, valid query.
- Steps:
  1. Fill both, then clear the Subject.
  2. Try Send Request.
- Expected Result: "Subject is required." shows, Send is disabled, no ticket request is sent.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-RQ-SUBJECT-MANDATORY.spec.ts`
- Notes: Manual: TC_SUBJECT_03 Latest result: Passes.

### TC-BHS-RQ-SWITCHING-CATEGORY-KEEPS-THE-QUERY-AND-RESETS-TYPE-AND-SUBJECT — Switching between Business Query and Technical Query keeps the typed query and sets the first type and its subject
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI).
- Test Data: See the script (no ticket is raised)
- Steps:
  1. On Raise Query type a Subject and a query
  2. Choose Technical Query, then Business Query again
  3. Read the type, Subject and query each time
- Expected Result: Switching between Business Query and Technical Query keeps the typed query and sets the first type and its subject.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-RQ-SWITCHING-CATEGORY-KEEPS-THE-QUERY-AND-RESETS-TYPE-AND-SUBJECT.spec.ts`
- Notes: No manual case (extra, page-level gap review 2026-10-21). LIVE: Technical Query sets the type "Login Issue" and the Subject "Login Issue"; back to Business Query sets "Others"; a typed query stays, a typed Subject is replaced. Latest result: Passes.

### TC-BHS-RQ-TECHNICAL-TYPES-FILL-THEIR-OWN-SUBJECT — Choosing each Technical Query type fills the Subject with that type name
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI).
- Test Data: See the script (no ticket is raised)
- Steps:
  1. On Raise Query choose Technical Query
  2. Choose each of the four types in turn
  3. Read the Subject each time
- Expected Result: Choosing each Technical Query type fills the Subject with that type name.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-RQ-TECHNICAL-TYPES-FILL-THEIR-OWN-SUBJECT.spec.ts`
- Notes: No manual case (extra, page-level gap review 2026-10-21).  Latest result: Passes.

### TC-BHS-RQ-TYPE-AUTOFILLS-SUBJECT — Choosing any Business or Technical query type fills the Subject with that type name
- Priority: High
- Type: Positive
- Preconditions: On Support > Raise Query.
- Test Data: Every Business and Technical type.
- Steps:
  1. Choose each type in turn.
  2. Read the Subject.
- Expected Result: Subject becomes the chosen type name for every type. (Counter, editing and single active type have their own scenarios.)
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-RQ-TYPE-AUTOFILLS-SUBJECT.spec.ts`
- Notes: Manual: TC_RQFLOW_02 Latest result: Passes.

### TC-BHS-RQ-UPLOAD-ACCEPTED-FORMATS — PDF, PNG, JPG and JPEG files are all accepted and show their file name
- Priority: High
- Type: Positive
- Preconditions: On Support > Raise Query.
- Test Data: PDF, PNG, JPG and JPEG files (small, in memory).
- Steps:
  1. Attach each file in turn.
  2. Remove each file.
- Expected Result: Each file is accepted: its name shows with a remove icon and no error line. (Scanning state: BHS-RQ-UPLOAD-CLEAN-FILE-SCAN-THEN-ATTACH.)
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-RQ-UPLOAD-ACCEPTED-FORMATS.spec.ts`
- Notes: Extra (beyond the manual list): all accepted formats incl. JPEG Latest result: Passes.

### TC-BHS-RQ-UPLOAD-ALWAYS-SHOWS-SCANNING-STATE — Every upload (PDF, PNG and a refused program file) shows "Scanning file for malware..." before its result
- Priority: High
- Type: Positive
- Preconditions: On Support > Raise Query.
- Test Data: PDF, PNG and a refused .exe (scan slowed by the test).
- Steps:
  1. Attach each file in turn.
- Expected Result: Every upload shows "Scanning file for malware..." before its result, accepted or refused.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-RQ-UPLOAD-ALWAYS-SHOWS-SCANNING-STATE.spec.ts`
- Notes: Manual: TC_NOTIF_01 Latest result: Passes.

### TC-BHS-RQ-UPLOAD-CLEAN-FILE-SCAN-THEN-ATTACH — A clean PDF shows the "Scanning file for malware..." state, then attaches with its file name and a remove icon
- Priority: High
- Type: Positive
- Preconditions: On Support > Raise Query.
- Test Data: Clean file Invoice_007.pdf (scan slowed by the test so the state is visible).
- Steps:
  1. Attach the file.
  2. Watch the screen until the scan ends.
- Expected Result: "Scanning file for malware..." shows, then the file name and a red x; no error.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-RQ-UPLOAD-CLEAN-FILE-SCAN-THEN-ATTACH.spec.ts`
- Notes: Manual: TC_UPLOAD_01 Latest result: Passes.

### TC-BHS-RQ-UPLOAD-CORRUPT-FILE-REJECTED — A corrupted file with a PDF extension is rejected instead of being attached
- Priority: Medium
- Type: Negative
- Preconditions: On Support > Raise Query.
- Test Data: A 6-byte file named .pdf that is not a PDF.
- Steps:
  1. Attach the file.
- Expected Result: The file is rejected with a clear message and not attached.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-RQ-UPLOAD-CORRUPT-FILE-REJECTED.spec.ts`
- Notes: Manual: TC_UPLOAD_07. KNOWN DEFECT in UAT: it passes the scan and is attached. Latest result: Fails (known defect).

### TC-BHS-RQ-UPLOAD-DOC-DOCX-HINT-MISMATCH — A DOCX file is accepted because the field hint lists DOC and DOCX as allowed
- Priority: Medium
- Type: Negative
- Preconditions: On Support > Raise Query.
- Test Data: A small .docx file.
- Steps:
  1. Read the upload hint: "Allowed formats: PDF, JPG, JPEG, PNG, DOC, DOCX".
  2. Attach a .docx file.
- Expected Result: The file is accepted, as the hint promises.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-RQ-UPLOAD-DOC-DOCX-HINT-MISMATCH.spec.ts`
- Notes: New (found while checking TC_UPLOAD_05). KNOWN DEFECT in UAT: DOCX is rejected with "Accepted formats: JPG, PDF, PNG." Hint and validation disagree. Latest result: Fails (known defect).

### TC-BHS-RQ-UPLOAD-EMPTY-FILE — A zero-byte file is rejected with a clear message and nothing is attached
- Priority: Medium
- Type: Edge
- Preconditions: On Support > Raise Query.
- Test Data: A zero-byte .pdf.
- Steps:
  1. Attach the empty file.
- Expected Result: "Please select a file to upload." is shown and nothing is attached.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-RQ-UPLOAD-EMPTY-FILE.spec.ts`
- Notes: Boundary: zero bytes Latest result: Passes.

### TC-BHS-RQ-UPLOAD-EXACTLY-1MB-REJECTED — A file of exactly 1 MB is rejected because the limit is "less than 1 MB"
- Priority: Medium
- Type: Negative
- Preconditions: On Support > Raise Query.
- Test Data: File of exactly 1,048,576 bytes.
- Steps:
  1. Attach the file.
- Expected Result: "File must be less than 1 MB." shows and nothing is attached.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-RQ-UPLOAD-EXACTLY-1MB-REJECTED.spec.ts`
- Notes: Owner decision 2026-10-09 (limit is "less than 1 MB"). KNOWN DEFECT in UAT: exactly 1 MB is accepted. Latest result: Fails (known defect).

### TC-BHS-RQ-UPLOAD-MALWARE-EICAR-REJECTED — The EICAR antivirus test file is detected by the scan and rejected with a clear message
- Priority: High
- Type: Negative
- Preconditions: On Support > Raise Query.
- Test Data: EICAR antivirus test string built in memory (never saved by the suite).
- Steps:
  1. Attach the EICAR file.
  2. Then attach a clean PDF.
- Expected Result: The scan refuses it (HTTP 422) and the page shows "This file appears to be corrupted or unsafe. Please upload a safe file." Nothing is attached; a clean file works afterwards.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-RQ-UPLOAD-MALWARE-EICAR-REJECTED.spec.ts`
- Notes: Manual: TC_UPLOAD_04 Latest result: Passes.

### TC-BHS-RQ-UPLOAD-REJECTED-FORMATS — Executable, text and double-extension files are rejected with the unsupported-type message and nothing is attached
- Priority: Medium
- Type: Negative
- Preconditions: On Support > Raise Query.
- Test Data: .exe, .txt and a double-extension file (invoice.pdf.exe).
- Steps:
  1. Attach each file.
  2. Then attach a valid PDF.
- Expected Result: Each shows "This file type isn't supported. Accepted formats: JPG, PDF, PNG." and nothing is attached. A valid file afterwards clears the error.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-RQ-UPLOAD-REJECTED-FORMATS.spec.ts`
- Notes: Manual: TC_UPLOAD_05 Latest result: Passes.

### TC-BHS-RQ-UPLOAD-REMOVE-ATTACHED-FILE — The remove icon detaches the file and returns the upload field to its empty state
- Priority: Medium
- Type: Positive
- Preconditions: On Support > Raise Query.
- Test Data: bhs-remove-me.pdf
- Steps:
  1. Attach a file.
  2. Click the red x.
- Expected Result: The file is detached; the field returns to its empty hint and the plus icon.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-RQ-UPLOAD-REMOVE-ATTACHED-FILE.spec.ts`
- Notes: Manual: TC_UPLOAD_02 Latest result: Passes.

### TC-BHS-RQ-UPLOAD-REPLACE-ATTACHED-FILE — Replacing an attached file keeps only the new file, in the field and in the request
- Priority: Low
- Type: Positive
- Preconditions: On Support > Raise Query.
- Test Data: File A (pdf), then File B (png).
- Steps:
  1. Attach A.
  2. Remove it and attach B.
  3. Press Send (captured and aborted).
- Expected Result: Only B is shown and, where the request carries file names, only B is sent.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-RQ-UPLOAD-REPLACE-ATTACHED-FILE.spec.ts`
- Notes: Manual: TC_UPLOAD_08. No ticket can be created: the call is aborted by the test. Latest result: Passes.

### TC-BHS-RQ-UPLOAD-SIZE-BOUNDARY — Files below 1 MB are accepted; 1 MB plus 1 KB and 2 MB are rejected with the size message
- Priority: High
- Type: Edge
- Preconditions: On Support > Raise Query.
- Test Data: Files of 1 KB, 1 MB minus 1 byte, 1 MB plus 1 KB and 2 MB.
- Steps:
  1. Attach each file in turn.
  2. Watch for the size message and for a scan call.
- Expected Result: Files below 1 MB are accepted. Larger files show "File must be less than 1 MB.", are not attached and are not sent for scanning.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-RQ-UPLOAD-SIZE-BOUNDARY.spec.ts`
- Notes: Manual: TC_UPLOAD_06 (1 MB confirmed on the live hint). Owner decision 2026-10-09: the limit is "less than 1 MB". Exactly 1 MB is BHS-RQ-UPLOAD-EXACTLY-1MB-REJECTED. Latest result: Passes.

### TC-BHS-RQ-VALID-FORM-RAISES-TICKET — A valid Business query with a PDF raises a ticket (Business ticket ID, entity name) and the confirmation closes with OK
- Priority: High
- Type: Positive
- Preconditions: On Support > Raise Query. Creates ONE real ticket in UAT.
- Test Data: Business Query, "Invoice Related Queries", unique Subject "SHS BIZ <stamp>", message, PDF.
- Steps:
  1. Choose the type, fill Subject and query, attach a PDF.
  2. Press Send Request.
- Expected Result: Ticket ID is BUS + three letters + nine digits and the entity name is MILTON BUYERS; the confirmation closes with OK. (Exact message text: BHS-RQ-CONFIRMATION-MESSAGE-FORMAT.)
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-RQ-VALID-FORM-RAISES-TICKET.spec.ts`
- Notes: Manual: TC_RQFLOW_04. Attachment is mandatory in UAT, so a file is attached (manual data had none). Latest result: Passes.

### TC-BHS-RQ-WHITESPACE-ONLY-INPUT — Subject and query made only of spaces are not accepted as a ticket
- Priority: Medium
- Type: Edge
- Preconditions: On Support > Raise Query.
- Test Data: Subject and query made of five spaces; valid PDF attached.
- Steps:
  1. Enter spaces in both fields.
  2. Attach a valid PDF.
  3. Try Send Request (the request is intercepted by the test).
- Expected Result: The form does not accept whitespace-only Subject and query: Send is blocked or a required message appears, and no ticket request is made.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-RQ-WHITESPACE-ONLY-INPUT.spec.ts`
- Notes: Manual: TC_QUERY_05. The ticket call is aborted by the test, so no ticket can be created. Latest result: Passes.

### TC-BHS-SESSION-EXPIRED-MID-SESSION — When the session ends while Help is open, the next action sends the user to Sign In
- Priority: High
- Type: Edge
- Preconditions: On Help, signed in.
- Test Data: Cookies and session storage cleared by the test.
- Steps:
  1. Clear the session while Help is open.
  2. Click a tab and refresh.
- Expected Result: The next action ends at Sign In, not on an empty page or an error.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-SESSION-EXPIRED-MID-SESSION.spec.ts`
- Notes: Session ending while Help is open (stands in for the 30-minute timeout) Latest result: Passes.

### TC-BHS-SESSION-LOGOUT-THEN-BACK — After logging out, Back does not bring Help back and the Help address leads to Sign In
- Priority: High
- Type: Edge
- Preconditions: Own fresh login.
- Test Data: N/A
- Steps:
  1. Sign in and open Help.
  2. Click the Log out icon.
  3. Press Back.
  4. Open /help directly.
- Expected Result: Logout ends at Sign In; Back does not show Help; /help leads to Sign In.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-SESSION-LOGOUT-THEN-BACK.spec.ts`
- Notes: Logout and Back Latest result: Passes.

### TC-BHS-SESSION-ROUTE-GUARD-SIGNED-OUT — Opening the Help address without a session sends the user to Sign In and shows no Help content
- Priority: High
- Type: Negative
- Preconditions: Signed out (no cookies).
- Test Data: /help and /freightForwarders/dashboard
- Steps:
  1. Open each address directly.
- Expected Result: The user lands on Sign In and no Help content is shown.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-SESSION-ROUTE-GUARD-SIGNED-OUT.spec.ts`
- Notes: Route guard Latest result: Passes.

### TC-BHS-SUPPORT-TABS-AND-DEFAULT-VIEW — Support shows Raise Query and Query Status; Raise Query opens empty (Business, Others, counters at zero, Send disabled)
- Priority: High
- Type: Positive
- Preconditions: On Help.
- Test Data: N/A
- Steps:
  1. Check FAQ is the active tab.
  2. Open Support.
  3. Open Raise Query and read the empty form.
  4. Open Query Status.
- Expected Result: Support opens on Query Status. Raise Query shows Business Query selected, type "Others", Subject and query empty with counters 0/50 and 0/250, upload hint with 1 MB limit, Send Request disabled.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-SUPPORT-TABS-AND-DEFAULT-VIEW.spec.ts`
- Notes: Manual: TC_RQFLOW_01. Live app opens Support on Query Status; the manual suite assumed Raise Query first. Latest result: Passes.

### TC-BHS-TNC-LONG-TEXT-SCROLLS-WITHOUT-LAYOUT-BREAK — Scrolling through the Terms and Privacy Policy text keeps the layout intact at every position
- Priority: Low
- Type: Positive
- Preconditions: On the Terms & Conditions tab.
- Test Data: N/A
- Steps:
  1. Scroll down in steps to the bottom, then back to the top.
- Expected Result: No sideways overflow, no overlapping or cut-off content, sidebar and tabs stay in place at every position.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-TNC-LONG-TEXT-SCROLLS-WITHOUT-LAYOUT-BREAK.spec.ts`
- Notes: Manual: TC_TNC_05 Latest result: Passes.

### TC-BHS-TNC-NO-PLACEHOLDER-TEXT — Terms & Conditions and Privacy Policy show real legal text, not Lorem Ipsum placeholder
- Priority: High
- Type: Negative
- Preconditions: On Help.
- Test Data: N/A
- Steps:
  1. Open the Terms & Conditions tab.
  2. Read both sections.
- Expected Result: Real, legally reviewed text is shown; the Lorem Ipsum placeholder does not appear.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-TNC-NO-PLACEHOLDER-TEXT.spec.ts`
- Notes: Manual: TC_TNC_04. KNOWN DEFECT in UAT: both sections are Lorem Ipsum. Must be replaced before release. Latest result: Fails (known defect).

### TC-BHS-TNC-SECTIONS-READ-ONLY — Terms & Conditions tab shows the Terms and the Privacy Policy as read-only text with no links, buttons or fields
- Priority: High
- Type: Positive
- Preconditions: On Help.
- Test Data: N/A
- Steps:
  1. Open the Terms & Conditions tab.
  2. Check for links, buttons or fields inside the legal text.
- Expected Result: Both Terms & Conditions and Privacy Policy are shown as read-only text. No interactive elements inside. (Sections shown: TC_TNC_01/02; scrolling: TC_TNC_05.)
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-TNC-SECTIONS-READ-ONLY.spec.ts`
- Notes: Manual: TC_TNC_03 Latest result: Passes.

### TC-BHS-TNC-SHOWS-PRIVACY-POLICY-SECTION — The Terms & Conditions tab also shows a separate Privacy Policy section with long read-only text
- Priority: High
- Type: Positive
- Preconditions: On Help.
- Test Data: N/A
- Steps:
  1. Open the Terms & Conditions tab.
  2. Scroll to the Privacy Policy.
- Expected Result: A separate Privacy Policy section is shown with long read-only text.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-TNC-SHOWS-PRIVACY-POLICY-SECTION.spec.ts`
- Notes: Manual: TC_TNC_02 Latest result: Passes.

### TC-BHS-TNC-SHOWS-TERMS-SECTION — The Terms & Conditions tab shows a Terms & Conditions section as long read-only text
- Priority: High
- Type: Positive
- Preconditions: On Help.
- Test Data: N/A
- Steps:
  1. Open the Terms & Conditions tab.
- Expected Result: A Terms & Conditions section is shown as long read-only text.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-TNC-SHOWS-TERMS-SECTION.spec.ts`
- Notes: Manual: TC_TNC_01

## Traceability: the 54 manual cases

| Manual case | Description (short) | Scenario script |
|---|---|---|
| TC_FAQ_01 | FAQ tab displays the accordion list of frequently asked questions | BHS-FAQ-TAB-SHOWS-ACCORDION-LIST |
| TC_FAQ_02 | Clicking a question's chevron expands and reveals the correct answer text | BHS-FAQ-EXPAND-SHOWS-CORRECT-ANSWER |
| TC_FAQ_03 | All three documented FAQ question/answer pairs display correctly | BHS-FAQ-ALL-THREE-QA-PAIRS-DISPLAY |
| TC_FAQ_04 | Collapsing an expanded question hides its answer text again | BHS-FAQ-COLLAPSE-OPEN-QUESTION |
| TC_FAQ_05 | Expanding a new question does not require manually collapsing the previously expanded one (single-open vs mult | BHS-FAQ-ACCORDION-SINGLE-OPEN |
| TC_FAQ_06 | Other questions remain visible (collapsed) in the list while one is expanded | BHS-FAQ-OTHER-QUESTIONS-STAY-VISIBLE |
| TC_FAQ_07 | FAQ tab handles a scenario with no FAQ content gracefully (future-proofing) | BHS-FAQ-EMPTY-STATE-MESSAGE |
| TC_TNC_01 | Terms & Conditions tab displays the Terms & Conditions section | BHS-TNC-SHOWS-TERMS-SECTION |
| TC_TNC_02 | Terms & Conditions tab also displays the Privacy Policy section | BHS-TNC-SHOWS-PRIVACY-POLICY-SECTION |
| TC_TNC_03 | Both legal sections are read-only with no interactive elements | BHS-TNC-SECTIONS-READ-ONLY |
| TC_TNC_04 | Production build displays final legal copy instead of placeholder Lorem Ipsum text | BHS-TNC-NO-PLACEHOLDER-TEXT |
| TC_TNC_05 | Long-form text scrolls smoothly without layout breaking | BHS-TNC-LONG-TEXT-SCROLLS-WITHOUT-LAYOUT-BREAK |
| TC_RQFLOW_01 | Support tab displays Raise Query and Query Status sub-tabs | BHS-SUPPORT-TABS-AND-DEFAULT-VIEW |
| TC_RQFLOW_02 | Selecting a Query Type auto-populates the Subject field | BHS-RQ-TYPE-AUTOFILLS-SUBJECT |
| TC_RQFLOW_03 | Auto-populated Subject field remains editable | BHS-RQ-AUTOFILLED-SUBJECT-STAYS-EDITABLE |
| TC_RQFLOW_04 | Submitting a valid Raise Query form creates a ticket successfully | BHS-RQ-VALID-FORM-RAISES-TICKET |
| TC_RQFLOW_05 | Newly raised ticket appears in Query Status after submission | BHS-RQ-NEW-TICKET-APPEARS-IN-QUERY-STATUS |
| TC_RQFLOW_06 | Raise Query form resets/clears after successful submission | BHS-RQ-FORM-RESETS-AFTER-SUBMIT |
| TC_QTYPE_01 | Query Type dropdown lists all documented categories | BHS-RQ-QUERY-TYPE-OPTIONS |
| TC_QTYPE_02 | Query Type is a mandatory field | BHS-RQ-QUERY-TYPE-ALWAYS-SELECTED |
| TC_QTYPE_03 | Only one Query Type can be selected at a time | BHS-RQ-ONLY-ONE-QUERY-TYPE-ACTIVE |
| TC_SUBJECT_01 | Subject field's live character counter displays and updates correctly | BHS-RQ-SUBJECT-COUNTER-LIVE |
| TC_SUBJECT_02 | Subject field enforces the 50-character maximum limit | BHS-RQ-SUBJECT-50-CHARACTER-LIMIT |
| TC_SUBJECT_03 | Subject field is mandatory (cannot be cleared to empty before submission) | BHS-RQ-SUBJECT-MANDATORY |
| TC_SUBJECT_04 | Subject field rejects/sanitizes script injection | BHS-RQ-SUBJECT-INJECTION-SAFE |
| TC_QUERY_01 | Add your query' field's live character counter displays and updates correctly | BHS-RQ-QUERY-COUNTER-LIVE |
| TC_QUERY_02 | Add your query' field enforces the 250-character maximum limit | BHS-RQ-QUERY-250-CHARACTER-LIMIT |
| TC_QUERY_03 | Add your query' field is mandatory | BHS-RQ-QUERY-MANDATORY |
| TC_QUERY_04 | Add your query' field rejects/sanitizes script injection | BHS-RQ-QUERY-INJECTION-SAFE |
| TC_QUERY_05 | Add your query' field enters leading/trailing whitespace consistently | BHS-RQ-QUERY-LEADING-TRAILING-SPACES-TRIMMED, BHS-RQ-WHITESPACE-ONLY-INPUT |
| TC_UPLOAD_01 | Uploading a clean file shows the 'Scanning file for malware' progress state, then attaches successfully | BHS-RQ-UPLOAD-CLEAN-FILE-SCAN-THEN-ATTACH |
| TC_UPLOAD_02 | Removing an attached file via the 'x' option works correctly | BHS-RQ-UPLOAD-REMOVE-ATTACHED-FILE |
| TC_UPLOAD_03 | File upload is mandatory: a ticket cannot be submitted without an attachment | BHS-RQ-ATTACHMENT-REQUIRED |
| TC_UPLOAD_04 | Uploading the EICAR antivirus test file triggers detection and rejection during the malware scan | BHS-RQ-UPLOAD-MALWARE-EICAR-REJECTED |
| TC_UPLOAD_05 | Uploading a file in an unsupported format is rejected | BHS-RQ-UPLOAD-DOC-DOCX-HINT-MISMATCH, BHS-RQ-UPLOAD-REJECTED-FORMATS |
| TC_UPLOAD_06 | Uploading a file exceeding the maximum allowed size is rejected | BHS-RQ-UPLOAD-SIZE-BOUNDARY |
| TC_UPLOAD_07 | Uploading a corrupted/malformed file is handled gracefully | BHS-RQ-UPLOAD-CORRUPT-FILE-REJECTED |
| TC_UPLOAD_08 | Replacing an already-attached file with a new one works correctly | BHS-RQ-UPLOAD-REPLACE-ATTACHED-FILE |
| TC_QSTATUS_01 | Query Status grid displays all documented columns | BHS-QS-GRID-COLUMNS-AND-ROWS |
| TC_QSTATUS_02 | Query Status grid lists only tickets raised by the current entity | BHS-ENTITY-SWITCH-KEEPS-HELP-WORKING, BHS-QS-OTHER-ENTITY-TICKETS-NOT-VISIBLE |
| TC_QSTATUS_03 | Newly raised ticket appears with Status = OPEN and correct Query Date | BHS-QS-NEW-TICKET-ACTIVE-WITH-TODAYS-DATE |
| TC_QSTATUS_04 | Remarks and Expected Resolution Date show '-' when not yet set by support | BHS-QS-REMARKS-AND-EXPECTED-DATE-DEFAULT |
| TC_QSTATUS_05 | View (Action) icon opens the correct ticket's details | BHS-QS-DOWNLOAD-ACTION |
| TC_QSTATUS_06 | Query Status grid displays an appropriate empty state when no tickets have been raised | BHS-QS-EMPTY-STATE-NO-TICKETS |
| TC_QSTATUS_07 | Subject column correctly reflects 'N/A' or the actual subject depending on data | BHS-QS-QUERY-TYPE-COLUMN-SHOWS-TYPE |
| TC_QSTATUS_08 | Ticket No. values are sequential and unique | BHS-QS-TICKET-NUMBERS-UNIQUE-AND-INCREASING |
| TC_NOTIF_01 | File uploads consistently show the malware-scanning interim state before acceptance | BHS-RQ-UPLOAD-ALWAYS-SHOWS-SCANNING-STATE |
| TC_NOTIF_02 | Successful ticket submission consistently includes both the Ticket ID and entity name in the confirmation | BHS-RQ-CONFIRMATION-MESSAGE-FORMAT |
| TC_NOTIF_03 | Character-limited fields (Subject, Query) consistently show a live running counter | BHS-RQ-BOTH-COUNTERS-INDEPENDENT-LIVE |
| TC_E2E_01 | Find an answer via FAQ flow works end-to-end | BHS-E2E-FIND-ANSWER-VIA-FAQ |
| TC_E2E_02 | Review legal terms flow works end-to-end | BHS-E2E-REVIEW-LEGAL-TERMS |
| TC_E2E_03 | Raise a support ticket flow works end-to-end | BHS-E2E-RAISE-TICKET-FULL-FLOW |
| TC_E2E_04 | Check ticket status flow works end-to-end | BHS-E2E-CHECK-TICKET-STATUS |
| TC_E2E_05 | Full flow: raise a new ticket, then immediately verify it appears correctly in Query Status | BHS-E2E-RAISE-THEN-VERIFY-IN-QUERY-STATUS | Latest result: Passes.

### TC-BHS-TNC-TERMS-COME-BEFORE-THE-PRIVACY-POLICY — Terms & Conditions tab shows the headings Terms & Conditions and Privacy Policy in that order
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI).
- Test Data: See the script (no ticket is raised)
- Steps:
  1. Open Help and the Terms & Conditions tab
  2. Read the section headings from top to bottom
- Expected Result: Terms & Conditions tab shows the headings Terms & Conditions and Privacy Policy in that order.
- Automation script path: `source/web/chrome/specs/Buyer Help and Support Page/BHS-TNC-TERMS-COME-BEFORE-THE-PRIVACY-POLICY.spec.ts`
- Notes: No manual case (extra, page-level gap review 2026-10-21).  Latest result: Passes.

## Traceability: the 54 manual cases

| Manual case | Description (short) | Scenario script |
|---|---|---|
| TC_FAQ_01 | FAQ tab displays the accordion list of frequently asked questions | BHS-FAQ-TAB-SHOWS-ACCORDION-LIST |
| TC_FAQ_02 | Clicking a question's chevron expands and reveals the correct answer text | BHS-FAQ-EXPAND-SHOWS-CORRECT-ANSWER |
| TC_FAQ_03 | All three documented FAQ question/answer pairs display correctly | BHS-FAQ-ALL-THREE-QA-PAIRS-DISPLAY |
| TC_FAQ_04 | Collapsing an expanded question hides its answer text again | BHS-FAQ-COLLAPSE-OPEN-QUESTION |
| TC_FAQ_05 | Expanding a new question does not require manually collapsing the previously expanded one (single-open vs mult | BHS-FAQ-ACCORDION-SINGLE-OPEN |
| TC_FAQ_06 | Other questions remain visible (collapsed) in the list while one is expanded | BHS-FAQ-OTHER-QUESTIONS-STAY-VISIBLE |
| TC_FAQ_07 | FAQ tab handles a scenario with no FAQ content gracefully (future-proofing) | BHS-FAQ-EMPTY-STATE-MESSAGE |
| TC_TNC_01 | Terms & Conditions tab displays the Terms & Conditions section | BHS-TNC-SHOWS-TERMS-SECTION |
| TC_TNC_02 | Terms & Conditions tab also displays the Privacy Policy section | BHS-TNC-SHOWS-PRIVACY-POLICY-SECTION |
| TC_TNC_03 | Both legal sections are read-only with no interactive elements | BHS-TNC-SECTIONS-READ-ONLY |
| TC_TNC_04 | Production build displays final legal copy instead of placeholder Lorem Ipsum text | BHS-TNC-NO-PLACEHOLDER-TEXT |
| TC_TNC_05 | Long-form text scrolls smoothly without layout breaking | BHS-TNC-LONG-TEXT-SCROLLS-WITHOUT-LAYOUT-BREAK |
| TC_RQFLOW_01 | Support tab displays Raise Query and Query Status sub-tabs | BHS-SUPPORT-TABS-AND-DEFAULT-VIEW |
| TC_RQFLOW_02 | Selecting a Query Type auto-populates the Subject field | BHS-RQ-TYPE-AUTOFILLS-SUBJECT |
| TC_RQFLOW_03 | Auto-populated Subject field remains editable | BHS-RQ-AUTOFILLED-SUBJECT-STAYS-EDITABLE |
| TC_RQFLOW_04 | Submitting a valid Raise Query form creates a ticket successfully | BHS-RQ-VALID-FORM-RAISES-TICKET |
| TC_RQFLOW_05 | Newly raised ticket appears in Query Status after submission | BHS-RQ-NEW-TICKET-APPEARS-IN-QUERY-STATUS |
| TC_RQFLOW_06 | Raise Query form resets/clears after successful submission | BHS-RQ-FORM-RESETS-AFTER-SUBMIT |
| TC_QTYPE_01 | Query Type dropdown lists all documented categories | BHS-RQ-QUERY-TYPE-OPTIONS |
| TC_QTYPE_02 | Query Type is a mandatory field | BHS-RQ-QUERY-TYPE-ALWAYS-SELECTED |
| TC_QTYPE_03 | Only one Query Type can be selected at a time | BHS-RQ-ONLY-ONE-QUERY-TYPE-ACTIVE |
| TC_SUBJECT_01 | Subject field's live character counter displays and updates correctly | BHS-RQ-SUBJECT-COUNTER-LIVE |
| TC_SUBJECT_02 | Subject field enforces the 50-character maximum limit | BHS-RQ-SUBJECT-50-CHARACTER-LIMIT |
| TC_SUBJECT_03 | Subject field is mandatory (cannot be cleared to empty before submission) | BHS-RQ-SUBJECT-MANDATORY |
| TC_SUBJECT_04 | Subject field rejects/sanitizes script injection | BHS-RQ-SUBJECT-INJECTION-SAFE |
| TC_QUERY_01 | Add your query' field's live character counter displays and updates correctly | BHS-RQ-QUERY-COUNTER-LIVE |
| TC_QUERY_02 | Add your query' field enforces the 250-character maximum limit | BHS-RQ-QUERY-250-CHARACTER-LIMIT |
| TC_QUERY_03 | Add your query' field is mandatory | BHS-RQ-QUERY-MANDATORY |
| TC_QUERY_04 | Add your query' field rejects/sanitizes script injection | BHS-RQ-QUERY-INJECTION-SAFE |
| TC_QUERY_05 | Add your query' field enters leading/trailing whitespace consistently | BHS-RQ-QUERY-LEADING-TRAILING-SPACES-TRIMMED, BHS-RQ-WHITESPACE-ONLY-INPUT |
| TC_UPLOAD_01 | Uploading a clean file shows the 'Scanning file for malware' progress state, then attaches successfully | BHS-RQ-UPLOAD-CLEAN-FILE-SCAN-THEN-ATTACH |
| TC_UPLOAD_02 | Removing an attached file via the 'x' option works correctly | BHS-RQ-UPLOAD-REMOVE-ATTACHED-FILE |
| TC_UPLOAD_03 | File upload is mandatory: a ticket cannot be submitted without an attachment | BHS-RQ-ATTACHMENT-REQUIRED |
| TC_UPLOAD_04 | Uploading the EICAR antivirus test file triggers detection and rejection during the malware scan | BHS-RQ-UPLOAD-MALWARE-EICAR-REJECTED |
| TC_UPLOAD_05 | Uploading a file in an unsupported format is rejected | BHS-RQ-UPLOAD-DOC-DOCX-HINT-MISMATCH, BHS-RQ-UPLOAD-REJECTED-FORMATS |
| TC_UPLOAD_06 | Uploading a file exceeding the maximum allowed size is rejected | BHS-RQ-UPLOAD-SIZE-BOUNDARY |
| TC_UPLOAD_07 | Uploading a corrupted/malformed file is handled gracefully | BHS-RQ-UPLOAD-CORRUPT-FILE-REJECTED |
| TC_UPLOAD_08 | Replacing an already-attached file with a new one works correctly | BHS-RQ-UPLOAD-REPLACE-ATTACHED-FILE |
| TC_QSTATUS_01 | Query Status grid displays all documented columns | BHS-QS-GRID-COLUMNS-AND-ROWS |
| TC_QSTATUS_03 | Newly raised ticket appears with Status = OPEN and correct Query Date | BHS-QS-NEW-TICKET-ACTIVE-WITH-TODAYS-DATE |
| TC_QSTATUS_04 | Remarks and Expected Resolution Date show '-' when not yet set by support | BHS-QS-REMARKS-AND-EXPECTED-DATE-DEFAULT |
| TC_QSTATUS_05 | View (Action) icon opens the correct ticket's details | BHS-QS-DOWNLOAD-ACTION |
| TC_QSTATUS_06 | Query Status grid displays an appropriate empty state when no tickets have been raised | BHS-QS-EMPTY-STATE-NO-TICKETS |
| TC_QSTATUS_07 | Subject column correctly reflects 'N/A' or the actual subject depending on data | BHS-QS-QUERY-TYPE-COLUMN-SHOWS-TYPE |
| TC_QSTATUS_08 | Ticket No. values are sequential and unique | BHS-QS-TICKET-NUMBERS-UNIQUE-AND-INCREASING |
| TC_NOTIF_01 | File uploads consistently show the malware-scanning interim state before acceptance | BHS-RQ-UPLOAD-ALWAYS-SHOWS-SCANNING-STATE |
| TC_NOTIF_02 | Successful ticket submission consistently includes both the Ticket ID and entity name in the confirmation | BHS-RQ-CONFIRMATION-MESSAGE-FORMAT |
| TC_NOTIF_03 | Character-limited fields (Subject, Query) consistently show a live running counter | BHS-RQ-BOTH-COUNTERS-INDEPENDENT-LIVE |
| TC_E2E_01 | Find an answer via FAQ flow works end-to-end | BHS-E2E-FIND-ANSWER-VIA-FAQ |
| TC_E2E_02 | Review legal terms flow works end-to-end | BHS-E2E-REVIEW-LEGAL-TERMS |
| TC_E2E_03 | Raise a support ticket flow works end-to-end | BHS-E2E-RAISE-TICKET-FULL-FLOW |
| TC_E2E_04 | Check ticket status flow works end-to-end | BHS-E2E-CHECK-TICKET-STATUS |
| TC_E2E_05 | Full flow: raise a new ticket, then immediately verify it appears correctly in Query Status | BHS-E2E-RAISE-THEN-VERIFY-IN-QUERY-STATUS |
