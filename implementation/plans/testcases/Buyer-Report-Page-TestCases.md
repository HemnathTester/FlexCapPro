# Buyer Report Page — Test Cases

Module: **buyer-report-page** (Reports side menu, tab **Saved Reports**: Scheduled Reports and Saved Reports panels, the Save Report dialog on the Invoice Master tab, the Create Schedule Report pop-up, and the scheduled e-mail read in yopmail)
Criticality: **Standard** (reports and schedules are read-only business data and e-mail; nothing here moves money, but a wrong schedule e-mails business data to a person and a deleted report cannot be recovered). Edge and negative coverage is deliberately heavy; the plain-language journeys are in `Buyer-Report-Page-UserScenarios.md`.
Source of truth used: `knowledge/doc/Flexcap_Pro_Regression_Usermodule_Testcases 1.xlsx` tab "Buyer Report Page" (74 manual cases, all mapped, built from a functional description and never executed), the live UAT screens captured 2026-10-16 and 2026-10-17 (locator map: `locator-maps/Buyer-Report-Page-Elements.md`) and the e-mails read in yopmail on 2026-10-16 (the e-mail scripts could not run again on 2026-10-17, see below).
**Structure: one script per scenario.** 131 scripts: the 74 manual cases (one script each) and 57 extra scenarios found on the live screens. 16 are NOT EXECUTED and sit in `specs/Buyer Report Page/Not Executed/` (11 need to read the buyer e-mail in yopmail, which on 2026-10-17 started showing a Cloudflare "Verify you are human" check that automation must not bypass, so they are manual checks for now and their script bodies are kept; 5 cannot be automated); 21 are `@known-defect`.
Run: `npm run test -- --product=chrome --module="Buyer Report Page"` (add `--headed` to watch, `--scenario=<ID>` for one; use `WORKERS=4` and leave the login window at its default).
Account: Buyer from `.env` (`BUYER_EMAIL`, `BUYER_PASSWORD`, OTP is the UAT default 000000). One login is reused for the run. **Every test creates its own saved report named `QA-AUTO-...` and deletes it afterwards (also when it fails); the reports that already exist on the account are never touched.**

### TC-BR-LIST-01-SAVED-REPORTS-TAB-LISTS-ALL-SAVED-REPORTS — The Saved Reports tab lists every saved report as its own card
- Priority: High
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: N/A
- Steps:
  1. Navigate to Reports
  2. Open the Saved Reports tab
- Expected Result: The Saved Reports tab lists every saved report as its own card.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-LIST-01-SAVED-REPORTS-TAB-LISTS-ALL-SAVED-REPORTS.spec.ts`
- Notes: Manual: TC_SAVEDLIST_01.

### TC-BR-LIST-02-REPORT-CARD-SHOWS-NAME-CHECKBOX-ACTIONS-AND-DATA — Each saved report card shows its name, a selection checkbox, the Schedule and Delete icons and, when opened, Business Name, Email and Invoice Number data
- Priority: High
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: N/A
- Steps:
  1. Open the Saved Reports tab
  2. Inspect a report card
- Expected Result: Each saved report card shows its name, a selection checkbox, the Schedule and Delete icons and, when opened, Business Name, Email and Invoice Number data.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-LIST-02-REPORT-CARD-SHOWS-NAME-CHECKBOX-ACTIONS-AND-DATA.spec.ts`
- Notes: Manual: TC_SAVEDLIST_02.

### TC-BR-LIST-03-REPORT-CARD-MATCHES-THE-SAVED-CONFIGURATION — A report saved without the Email and Currency columns previews exactly the other 17 columns, each with a proper heading (no "Null")
- Priority: High
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: Specific report configuration
- Steps:
  1. Save a report with specific, identifiable filter/column selections
  2. Compare the resulting report card's displayed details against what was configured
- Expected Result: A report saved without the Email and Currency columns previews exactly the other 17 columns, each with a proper heading (no "Null").
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-LIST-03-REPORT-CARD-MATCHES-THE-SAVED-CONFIGURATION.spec.ts`
- Notes: Manual: TC_SAVEDLIST_03. LIVE: the Credit Note column is sent with a null key (POST /auth/report/save keys [..., null, ...]), so its preview heading is "Null" and its cells are empty; some headings also differ from the Invoice Master (Paidamount / Pendingamount). Known defect: the script asserts the correct behaviour and fails until it is fixed.

### TC-BR-LIST-04-EMPTY-SAVED-REPORTS-SHOWS-EMPTY-STATE — With no saved reports the Saved Reports tab shows an empty-state message, not a blank panel
- Priority: Medium
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: No saved reports
- Steps:
  1. View the Saved Reports tab for a user with no saved reports
- Expected Result: With no saved reports the Saved Reports tab shows an empty-state message, not a blank panel.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-LIST-04-EMPTY-SAVED-REPORTS-SHOWS-EMPTY-STATE.spec.ts`
- Notes: Manual: TC_SAVEDLIST_04. The list answer (GET /auth/report/all-by-me) is replaced locally by an empty list; nothing is written.

### TC-BR-LIST-05-MANY-SAVED-REPORTS-LOAD-WITHOUT-PERFORMANCE-ISSUES — With 60 saved reports every card is listed within 15 seconds and the page keeps working
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: 50+ saved reports
- Steps:
  1. View the Saved Reports tab for a user with a large number of saved reports (e.g., 50+)
- Expected Result: With 60 saved reports every card is listed within 15 seconds and the page keeps working.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-LIST-05-MANY-SAVED-REPORTS-LOAD-WITHOUT-PERFORMANCE-ISSUES.spec.ts`
- Notes: Manual: TC_SAVEDLIST_05. The list answer is repeated locally 60 times; nothing is written.

### TC-BR-LIST-06-CARD-CHECKBOX-TOGGLES-SELECTION — Clicking the checkbox of a card selects it (green tick) and clicking again clears it
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: N/A
- Steps:
  1. Click the selection checkbox on a report card
- Expected Result: Clicking the checkbox of a card selects it (green tick) and clicking again clears it.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-LIST-06-CARD-CHECKBOX-TOGGLES-SELECTION.spec.ts`
- Notes: Manual: TC_SAVEDLIST_06.

### TC-BR-ACT-01-DELETE-REPORT-REMOVES-IT-AFTER-CONFIRMATION — Delete asks "Delete Report?" first and, after Yes, Delete, the report is gone for good
- Priority: High
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: N/A
- Steps:
  1. Click the Delete icon on a report card
  2. Confirm the deletion in the confirmation prompt
- Expected Result: Delete asks "Delete Report?" first and, after Yes, Delete, the report is gone for good.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-ACT-01-DELETE-REPORT-REMOVES-IT-AFTER-CONFIRMATION.spec.ts`
- Notes: Manual: TC_ACTION_01.

### TC-BR-ACT-02-DELETE-CAN-BE-CANCELLED — Cancel on the delete confirmation keeps the report
- Priority: Medium
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: N/A
- Steps:
  1. Click the Delete icon on a report card
  2. Click 'Cancel' or dismiss the confirmation prompt
- Expected Result: Cancel on the delete confirmation keeps the report.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-ACT-02-DELETE-CAN-BE-CANCELLED.spec.ts`
- Notes: Manual: TC_ACTION_02.

### TC-BR-ACT-03-DELETING-A-SCHEDULED-REPORT-REMOVES-IT-AND-ITS-SCHEDULE — Deleting a scheduled report removes it from both panels, also after a reload (the e-mail side is in BR-MAIL-08)
- Priority: High
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: Scheduled report, then deleted
- Steps:
  1. Create a schedule for a saved report
  2. Delete that saved report
  3. Wait past the next scheduled execution time
- Expected Result: Deleting a scheduled report removes it from both panels, also after a reload (the e-mail side is in BR-MAIL-08).
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-ACT-03-DELETING-A-SCHEDULED-REPORT-REMOVES-IT-AND-ITS-SCHEDULE.spec.ts`
- Notes: Manual: TC_ACTION_03.

### TC-BR-ACT-04-EXPAND-AND-COLLAPSE-SHOW-AND-HIDE-THE-PREVIEW — The chevron opens the report data inside the card and closes it again without breaking the layout
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: N/A
- Steps:
  1. Click the Expand icon on a report card
  2. Observe the report preview
  3. Click Collapse
- Expected Result: The chevron opens the report data inside the card and closes it again without breaking the layout.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-ACT-04-EXPAND-AND-COLLAPSE-SHOW-AND-HIDE-THE-PREVIEW.spec.ts`
- Notes: Manual: TC_ACTION_04.

### TC-BR-ACT-05-PREVIEW-SHOWS-THE-SAME-DATA-AS-THE-INVOICE-MASTER — The first invoices in the preview are the same as the first rows of the Invoice Master the report was saved from
- Priority: High
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: Known report data
- Steps:
  1. Expand a report card's preview
  2. Compare the previewed data against the actual underlying report data
- Expected Result: The first invoices in the preview are the same as the first rows of the Invoice Master the report was saved from.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-ACT-05-PREVIEW-SHOWS-THE-SAME-DATA-AS-THE-INVOICE-MASTER.spec.ts`
- Notes: Manual: TC_ACTION_05.

### TC-BR-ACT-06-PREVIEW-OF-A-REPORT-WITHOUT-DATA-SAYS-SO — A report whose data is empty shows a "no data" message in its preview, not a blank area
- Priority: Medium
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: Report with zero matching records
- Steps:
  1. Expand a report card whose underlying data set is empty (e.g., no matching invoices)
- Expected Result: A report whose data is empty shows a "no data" message in its preview, not a blank area.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-ACT-06-PREVIEW-OF-A-REPORT-WITHOUT-DATA-SAYS-SO.spec.ts`
- Notes: Manual: TC_ACTION_06. The data request behind the preview is answered locally with an empty list; nothing is written.

### TC-BR-ACT-07-SEVERAL-CARDS-CAN-BE-OPEN-AT-THE-SAME-TIME — Two cards can be open together and closing one leaves the other open
- Priority: Low
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: Report Card A and B
- Steps:
  1. Expand Report Card A
  2. Expand Report Card B without collapsing A
  3. Observe both cards
- Expected Result: Two cards can be open together and closing one leaves the other open.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-ACT-07-SEVERAL-CARDS-CAN-BE-OPEN-AT-THE-SAME-TIME.spec.ts`
- Notes: Manual: TC_ACTION_07. LIVE: opening a second card closes the first (only one preview is open at a time); the manual case expects them to be independent. Known defect: the script asserts the correct behaviour and fails until it is fixed.

### TC-BR-BULK-01-SEVERAL-REPORTS-CAN-BE-SELECTED-AND-BULK-ACTION-BECOMES-AVAILABLE — Selecting three reports marks all three and switches Bulk Action on (Delete and Schedule)
- Priority: High
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: 3 reports selected
- Steps:
  1. Check the selection checkbox on 3 different report cards
- Expected Result: Selecting three reports marks all three and switches Bulk Action on (Delete and Schedule).
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-BULK-01-SEVERAL-REPORTS-CAN-BE-SELECTED-AND-BULK-ACTION-BECOMES-AVAILABLE.spec.ts`
- Notes: Manual: TC_BULK_01.

### TC-BR-BULK-02-BULK-ACTION-TOUCHES-ONLY-THE-SELECTED-REPORTS — Bulk Delete of 2 selected reports removes those 2 and leaves the third
- Priority: High
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: 2 of 5 reports selected
- Steps:
  1. Select 2 out of 5 available reports
  2. Apply a supported bulk action (e.g., bulk delete)
- Expected Result: Bulk Delete of 2 selected reports removes those 2 and leaves the third.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-BULK-02-BULK-ACTION-TOUCHES-ONLY-THE-SELECTED-REPORTS.spec.ts`
- Notes: Manual: TC_BULK_02.

### TC-BR-BULK-03-BULK-ACTION-IS-DISABLED-WITHOUT-A-SELECTION — With nothing selected Bulk Action is greyed out and does not open
- Priority: Medium
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: No reports selected
- Steps:
  1. Ensure no report cards are selected
  2. Attempt to access the Bulk Action option
- Expected Result: With nothing selected Bulk Action is greyed out and does not open.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-BULK-03-BULK-ACTION-IS-DISABLED-WITHOUT-A-SELECTION.spec.ts`
- Notes: Manual: TC_BULK_03.

### TC-BR-BULK-04-BULK-ACTION-ON-MANY-SELECTED-REPORTS-WORKS — Select All on a list of 25 reports switches on Bulk Action (Delete, Schedule) and every card is ticked
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: 20+ reports selected
- Steps:
  1. Select a large number of reports (e.g., 20+)
  2. Apply a bulk action
- Expected Result: Select All on a list of 25 reports switches on Bulk Action (Delete, Schedule) and every card is ticked.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-BULK-04-BULK-ACTION-ON-MANY-SELECTED-REPORTS-WORKS.spec.ts`
- Notes: Manual: TC_BULK_04. The list is answered locally with 25 reports and nothing is applied (the reports do not exist).

### TC-BR-SELALL-01-SELECT-ALL-SELECTS-EVERY-CARD-OF-ITS-PANEL — Select All ticks every card of its own panel at once
- Priority: High
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: N/A
- Steps:
  1. Click the 'Select All' checkbox
- Expected Result: Select All ticks every card of its own panel at once.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-SELALL-01-SELECT-ALL-SELECTS-EVERY-CARD-OF-ITS-PANEL.spec.ts`
- Notes: Manual: TC_SELECTALL_01.

### TC-BR-SELALL-02-DESELECTING-SELECT-ALL-CLEARS-EVERY-CARD — Unticking Select All clears every card
- Priority: High
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: N/A
- Steps:
  1. With Select All checked, click it again to uncheck
- Expected Result: Unticking Select All clears every card.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-SELALL-02-DESELECTING-SELECT-ALL-CLEARS-EVERY-CARD.spec.ts`
- Notes: Manual: TC_SELECTALL_02.

### TC-BR-SELALL-03-SELECT-ALL-STAYS-INSIDE-ITS-OWN-PANEL — Select All of the Saved panel does not select the cards of the Scheduled panel, and the list has no pages
- Priority: Medium
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: Paginated saved reports
- Steps:
  1. With multiple pages of saved reports, click 'Select All' on page 1
  2. Navigate to page 2
- Expected Result: Select All of the Saved panel does not select the cards of the Scheduled panel, and the list has no pages.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-SELALL-03-SELECT-ALL-STAYS-INSIDE-ITS-OWN-PANEL.spec.ts`
- Notes: Manual: TC_SELECTALL_03. LIVE: there is no paging on the Saved Reports tab, so the "other pages" part of the manual case does not apply; the panel boundary is checked instead.

### TC-BR-SELALL-04-UNTICKING-ONE-CARD-UPDATES-SELECT-ALL — After Select All, unticking one card makes the Select All box no longer fully ticked
- Priority: Medium
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: N/A
- Steps:
  1. Click Select All
  2. Manually deselect one individual report card
- Expected Result: After Select All, unticking one card makes the Select All box no longer fully ticked.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-SELALL-04-UNTICKING-ONE-CARD-UPDATES-SELECT-ALL.spec.ts`
- Notes: Manual: TC_SELECTALL_04. LIVE: Select All stays ticked although one card was unticked. Known defect: the script asserts the correct behaviour and fails until it is fixed.

### TC-BR-POP-01-SCHEDULE-ICON-OPENS-THE-CREATE-SCHEDULE-REPORT-POPUP — The Schedule icon of a saved report opens Create Schedule Report with frequency, time, name, message and attachment choices
- Priority: High
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: N/A
- Steps:
  1. Select a saved report
  2. Click the Schedule icon
- Expected Result: The Schedule icon of a saved report opens Create Schedule Report with frequency, time, name, message and attachment choices.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-POP-01-SCHEDULE-ICON-OPENS-THE-CREATE-SCHEDULE-REPORT-POPUP.spec.ts`
- Notes: Manual: TC_SCHEDPOPUP_01.

### TC-BR-POP-02-SCHEDULE-IS-OFFERED-ONLY-ON-A-SAVED-REPORT-CARD — Schedule exists only as an icon on each saved report: not in the panel header and not in Bulk Action
- Priority: High
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: No report selected
- Steps:
  1. Without selecting any report, attempt to click a Schedule action
- Expected Result: Schedule exists only as an icon on each saved report: not in the panel header and not in Bulk Action.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-POP-02-SCHEDULE-IS-OFFERED-ONLY-ON-A-SAVED-REPORT-CARD.spec.ts`
- Notes: Manual: TC_SCHEDPOPUP_02. LIVE: there is no separate Schedule button that could be pressed with no report chosen; the icon always belongs to one report.

### TC-BR-POP-03-AN-UNSAVED-REPORT-HAS-NO-SCHEDULE-OPTION — The Invoice Master (an unsaved report) offers no Schedule icon or button
- Priority: High
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: Unsaved report configuration
- Steps:
  1. Attempt to access the Schedule functionality from an unsaved/in-progress report configuration (Invoice Master tab, not yet saved)
- Expected Result: The Invoice Master (an unsaved report) offers no Schedule icon or button.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-POP-03-AN-UNSAVED-REPORT-HAS-NO-SCHEDULE-OPTION.spec.ts`
- Notes: Manual: TC_SCHEDPOPUP_03.

### TC-BR-POP-04-POPUP-LABELS-ARE-CLEAR-AND-ALIGNED — The pop-up shows every field with a clear label, inside the box and lined up on the left
- Priority: Low
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: N/A
- Steps:
  1. Open the Create Schedule Report popup
  2. Visually inspect field labels and layout
- Expected Result: The pop-up shows every field with a clear label, inside the box and lined up on the left.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-POP-04-POPUP-LABELS-ARE-CLEAR-AND-ALIGNED.spec.ts`
- Notes: Manual: TC_SCHEDPOPUP_04.

### TC-BR-POP-05-POPUP-REOPENS-CLEAN-AFTER-CANCEL — After typing and cancelling, the pop-up opens again with the default form
- Priority: Medium
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: Partial data entered then discarded
- Steps:
  1. Open the popup, enter partial data, close without scheduling
  2. Reopen the popup for the same report
- Expected Result: After typing and cancelling, the pop-up opens again with the default form.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-POP-05-POPUP-REOPENS-CLEAN-AFTER-CANCEL.spec.ts`
- Notes: Manual: TC_SCHEDPOPUP_05.

### TC-BR-FREQ-01-EACH-REPORT-FREQUENCY-CAN-BE-SCHEDULED — Daily, Weekly and Monthly are each accepted and sent as chosen
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: Report Frequency: Daily
- Steps:
  1. Open Create Schedule Report popup
  2. Select an option for 'Report Frequency'
  3. Complete other fields
  4. Click Schedule Report
- Expected Result: Daily, Weekly and Monthly are each accepted and sent as chosen.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-FREQ-01-EACH-REPORT-FREQUENCY-CAN-BE-SCHEDULED.spec.ts`
- Notes: Manual: TC_SCHED_FREQ_01.

### TC-BR-FREQ-02-ONLY-ONE-FREQUENCY-IS-SELECTED-AT-A-TIME — Choosing another frequency clears the previous one
- Priority: Medium
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: Report Frequency: two options
- Steps:
  1. Select one option for 'Report Frequency'
  2. Attempt to select a second option
- Expected Result: Choosing another frequency clears the previous one.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-FREQ-02-ONLY-ONE-FREQUENCY-IS-SELECTED-AT-A-TIME.spec.ts`
- Notes: Manual: TC_SCHED_FREQ_02.

### TC-BR-FREQ-03-A-FREQUENCY-IS-ALWAYS-SELECTED — Daily is selected from the start and clicking it again cannot leave the frequency empty
- Priority: Medium
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: Report Frequency: (unselected)
- Steps:
  1. Leave 'Report Frequency' unselected
  2. Complete other fields
  3. Click Schedule Report
- Expected Result: Daily is selected from the start and clicking it again cannot leave the frequency empty.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-FREQ-03-A-FREQUENCY-IS-ALWAYS-SELECTED.spec.ts`
- Notes: Manual: TC_SCHED_FREQ_03. LIVE: Daily is preselected, so the manual "leave Report Frequency unselected" cannot happen; the default is checked instead.

### TC-BR-FREQ-04-ALL-THREE-FREQUENCY-OPTIONS-ARE-LISTED — The frequency choices are exactly Daily, Weekly, Monthly, no duplicates
- Priority: Low
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: Report Frequency: full option list
- Steps:
  1. Open the 'Report Frequency' selector
  2. Review all available options
- Expected Result: The frequency choices are exactly Daily, Weekly, Monthly, no duplicates.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-FREQ-04-ALL-THREE-FREQUENCY-OPTIONS-ARE-LISTED.spec.ts`
- Notes: Manual: TC_SCHED_FREQ_04.

### TC-BR-TIME-01-A-VALID-SCHEDULE-TIME-IS-ACCEPTED — Choosing 9:00 AM on the clock fills the time box and is sent as 09:00
- Priority: High
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: Schedule Time: 09:00 AM
- Steps:
  1. Open the time picker for Schedule Time
  2. Select a valid time
  3. Complete other fields
  4. Click Schedule Report
- Expected Result: Choosing 9:00 AM on the clock fills the time box and is sent as 09:00.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-TIME-01-A-VALID-SCHEDULE-TIME-IS-ACCEPTED.spec.ts`
- Notes: Manual: TC_SCHED_TIME_01.

### TC-BR-TIME-02-AN-UNSET-SCHEDULE-TIME-IS-REFUSED — Scheduling without choosing a time shows "Schedule Time is required" and creates nothing
- Priority: High
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: Schedule Time: (unset)
- Steps:
  1. Leave Schedule Time unselected
  2. Complete other fields
  3. Click Schedule Report
- Expected Result: Scheduling without choosing a time shows "Schedule Time is required" and creates nothing.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-TIME-02-AN-UNSET-SCHEDULE-TIME-IS-REFUSED.spec.ts`
- Notes: Manual: TC_SCHED_TIME_02. LIVE: with the time box empty the schedule is created with 00:00 and no message. Known defect: the script asserts the correct behaviour and fails until it is fixed.

### TC-BR-TIME-03-THE-TIME-BOX-ONLY-OFFERS-VALID-TIMES — The time box cannot be typed into and its clock offers only hours 1-12 and minutes 00-55
- Priority: Medium
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: Time: 25:00 or similar invalid value
- Steps:
  1. Attempt to enter/select an invalid time value (e.g., '25:00' if manually typeable)
- Expected Result: The time box cannot be typed into and its clock offers only hours 1-12 and minutes 00-55.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-TIME-03-THE-TIME-BOX-ONLY-OFFERS-VALID-TIMES.spec.ts`
- Notes: Manual: TC_SCHED_TIME_03.

### TC-BR-NAME-01-A-VALID-REPORT-NAME-IS-ACCEPTED — A normal Report Name is accepted and sent
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: Report Name: Weekly Milton Buyers Report
- Steps:
  1. Open Create Schedule Report popup
  2. Enter a valid value in 'Report Name'
  3. Complete other mandatory fields
  4. Click Schedule Report
- Expected Result: A normal Report Name is accepted and sent.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-NAME-01-A-VALID-REPORT-NAME-IS-ACCEPTED.spec.ts`
- Notes: Manual: TC_SCHED_NAME_01.

### TC-BR-NAME-02-AN-EMPTY-REPORT-NAME-IS-REFUSED — An empty Report Name shows "Report Name is required" and creates nothing
- Priority: Medium
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: Report Name: (empty)
- Steps:
  1. Leave 'Report Name' empty
  2. Complete other fields
  3. Click Schedule Report
- Expected Result: An empty Report Name shows "Report Name is required" and creates nothing.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-NAME-02-AN-EMPTY-REPORT-NAME-IS-REFUSED.spec.ts`
- Notes: Manual: TC_SCHED_NAME_02.

### TC-BR-NAME-03-A-VERY-LONG-REPORT-NAME-IS-LIMITED — A 300-character Report Name is cut or refused
- Priority: Low
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: Report Name: 300+ character string
- Steps:
  1. Enter an excessively long value (300+ characters) in 'Report Name'
  2. Attempt to schedule
- Expected Result: A 300-character Report Name is cut or refused.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-NAME-03-A-VERY-LONG-REPORT-NAME-IS-LIMITED.spec.ts`
- Notes: Manual: TC_SCHED_NAME_03. LIVE (probe): the box has no length limit. Known defect: the script asserts the correct behaviour and fails until it is fixed.

### TC-BR-NAME-04-SCRIPT-IN-THE-REPORT-NAME-IS-NOT-STORED-OR-RUN — A <script> Report Name runs nothing and is not stored as script text
- Priority: High
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: Report Name: <script>alert(1)</script>
- Steps:
  1. Enter a script/SQL injection payload in 'Report Name'
  2. Attempt to schedule
- Expected Result: A <script> Report Name runs nothing and is not stored as script text.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-NAME-04-SCRIPT-IN-THE-REPORT-NAME-IS-NOT-STORED-OR-RUN.spec.ts`
- Notes: Manual: TC_SCHED_NAME_04. LIVE (probe): the payload is sent exactly as typed. Known defect: the script asserts the correct behaviour and fails until it is fixed.

### TC-BR-NAME-05-SPACES-AROUND-THE-REPORT-NAME-ARE-TRIMMED — Spaces at the start and end of the name are removed before saving
- Priority: Low
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: Report Name: ' Weekly Milton Buyers Report '
- Steps:
  1. Enter ' Weekly Milton Buyers Report ' with leading/trailing spaces
  2. Attempt to schedule
- Expected Result: Spaces at the start and end of the name are removed before saving.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-NAME-05-SPACES-AROUND-THE-REPORT-NAME-ARE-TRIMMED.spec.ts`
- Notes: Manual: TC_SCHED_NAME_05. LIVE (probe): the name is sent with its spaces. Known defect: the script asserts the correct behaviour and fails until it is fixed.

### TC-BR-NAME-06-THE-REPORT-NAME-SHOWS-IN-THE-SCHEDULED-LIST — After scheduling, the Report Name that was typed shows in the Scheduled Reports list
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: Report Name: Weekly Milton Buyers Report
- Steps:
  1. Create a schedule with a specific 'Report Name' value
  2. View the resulting scheduled report entry
- Expected Result: After scheduling, the Report Name that was typed shows in the Scheduled Reports list.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-NAME-06-THE-REPORT-NAME-SHOWS-IN-THE-SCHEDULED-LIST.spec.ts`
- Notes: Manual: TC_SCHED_NAME_06. LIVE: the Scheduled card shows the saved report name, not the schedule's Report Name. Known defect: the script asserts the correct behaviour and fails until it is fixed.

### TC-BR-MSG-01-THE-MESSAGE-IS-SENT-WITH-THE-SCHEDULE — A message typed in the pop-up is saved with the schedule (and appears in the e-mail, see BR-MAIL-02)
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: Message: 'Please review this week's outstanding invoices.'
- Steps:
  1. Enter a message in the Message field
  2. Complete other mandatory fields
  3. Click Schedule Report
  4. Wait for/inspect the generated email
- Expected Result: A message typed in the pop-up is saved with the schedule (and appears in the e-mail, see BR-MAIL-02).
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-MSG-01-THE-MESSAGE-IS-SENT-WITH-THE-SCHEDULE.spec.ts`
- Notes: Manual: TC_SCHED_MSG_01.

### TC-BR-MSG-02-THE-MESSAGE-IS-OPTIONAL — Scheduling with an empty message succeeds
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: Message: (empty)
- Steps:
  1. Leave the Message field empty
  2. Complete other mandatory fields
  3. Click Schedule Report
- Expected Result: Scheduling with an empty message succeeds.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-MSG-02-THE-MESSAGE-IS-OPTIONAL.spec.ts`
- Notes: Manual: TC_SCHED_MSG_02.

### TC-BR-MSG-03-A-LONG-OR-SCRIPT-MESSAGE-IS-LIMITED-AND-CLEANED — A 1000-character message is cut or refused, and a <script> message runs nothing
- Priority: Medium
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: 1000+ character message; <script>alert(1)</script>
- Steps:
  1. Enter an excessively long message (1000+ characters)
  2. Attempt to schedule
  3. Separately, enter a script/HTML injection payload in the Message field and schedule
- Expected Result: A 1000-character message is cut or refused, and a <script> message runs nothing.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-MSG-03-A-LONG-OR-SCRIPT-MESSAGE-IS-LIMITED-AND-CLEANED.spec.ts`
- Notes: Manual: TC_SCHED_MSG_03. LIVE (probe): the message box has no limit and the payload is sent as typed. Known defect: the script asserts the correct behaviour and fails until it is fixed.

### TC-BR-FMT-01-EACH-ATTACHMENT-FORMAT-CAN-BE-SCHEDULED — .pdf, .xlsx and .csv are each accepted and sent as chosen
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: Attachment Format: PDF (.pdf)
- Steps:
  1. Open Create Schedule Report popup
  2. Select an option for 'Attachment Format'
  3. Complete other fields
  4. Click Schedule Report
- Expected Result: .pdf, .xlsx and .csv are each accepted and sent as chosen.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-FMT-01-EACH-ATTACHMENT-FORMAT-CAN-BE-SCHEDULED.spec.ts`
- Notes: Manual: TC_SCHED_FORMAT_01.

### TC-BR-FMT-02-ONLY-ONE-ATTACHMENT-FORMAT-IS-SELECTED-AT-A-TIME — Choosing another format clears the previous one
- Priority: Medium
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: Attachment Format: two options
- Steps:
  1. Select one option for 'Attachment Format'
  2. Attempt to select a second option
- Expected Result: Choosing another format clears the previous one.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-FMT-02-ONLY-ONE-ATTACHMENT-FORMAT-IS-SELECTED-AT-A-TIME.spec.ts`
- Notes: Manual: TC_SCHED_FORMAT_02.

### TC-BR-FMT-03-AN-ATTACHMENT-FORMAT-IS-ALWAYS-SELECTED — .pdf is selected from the start and clicking it again cannot leave the format empty
- Priority: Medium
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: Attachment Format: (unselected)
- Steps:
  1. Leave 'Attachment Format' unselected
  2. Complete other fields
  3. Click Schedule Report
- Expected Result: .pdf is selected from the start and clicking it again cannot leave the format empty.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-FMT-03-AN-ATTACHMENT-FORMAT-IS-ALWAYS-SELECTED.spec.ts`
- Notes: Manual: TC_SCHED_FORMAT_03. LIVE: .pdf is preselected, so the manual "leave Attachment Format unselected" cannot happen; the default is checked instead.

### TC-BR-FMT-04-ALL-THREE-ATTACHMENT-FORMATS-ARE-LISTED — The attachment choices are exactly .pdf, .xlsx, .csv, no duplicates
- Priority: Low
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: Attachment Format: full option list
- Steps:
  1. Open the 'Attachment Format' selector
  2. Review all available options
- Expected Result: The attachment choices are exactly .pdf, .xlsx, .csv, no duplicates.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-FMT-04-ALL-THREE-ATTACHMENT-FORMATS-ARE-LISTED.spec.ts`
- Notes: Manual: TC_SCHED_FORMAT_04.

### TC-BR-IM-01-INVOICE-MASTER-SHOWS-FILTERS-TABLE-COLUMN-MENU-SAVE-AND-PAGING — The Invoice Master tab shows the search box, the Currency, Status and Date filters, the invoice table, Add or Remove Column, Save Report and the paging bar with 10 rows
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: See the script
- Steps:
  1. Open Reports from the side menu (Invoice Master tab)
  2. Look at the search box, the three filters, the table, Add or Remove Column, Save Report and the paging bar
- Expected Result: The Invoice Master tab shows the search box, the Currency, Status and Date filters, the invoice table, Add or Remove Column, Save Report and the paging bar with 10 rows.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-IM-01-INVOICE-MASTER-SHOWS-FILTERS-TABLE-COLUMN-MENU-SAVE-AND-PAGING.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-17)).

### TC-BR-IM-02-TABLE-SHOWS-THE-19-INVOICE-COLUMNS-IN-ORDER — The invoice table has the 19 documented columns in the documented order
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: See the script
- Steps:
  1. Open the Invoice Master tab
  2. Read the table headings left to right
- Expected Result: The invoice table has the 19 documented columns in the documented order.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-IM-02-TABLE-SHOWS-THE-19-INVOICE-COLUMNS-IN-ORDER.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-17)).

### TC-BR-IM-03-BUSINESS-SEARCH-NARROWS-THE-LIST — Typing a Business Name filters the invoice list to matching businesses only
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: See the script
- Steps:
  1. Type PRODUBAI in the Enter Business Name box
  2. Read the Business Name of every row and the Showing total
- Expected Result: Typing a Business Name filters the invoice list to matching businesses only.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-IM-03-BUSINESS-SEARCH-NARROWS-THE-LIST.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-17)).

### TC-BR-IM-04-BUSINESS-SEARCH-IGNORES-UPPER-AND-LOWER-CASE — Searching in lower case and in upper case finds the same invoices
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: See the script
- Steps:
  1. Search PRODUBAI and note the total
  2. Search produbai and note the total
- Expected Result: Searching in lower case and in upper case finds the same invoices.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-IM-04-BUSINESS-SEARCH-IGNORES-UPPER-AND-LOWER-CASE.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-17)).

### TC-BR-IM-05-CLEARING-THE-SEARCH-RESTORES-THE-FULL-LIST — Emptying the search box brings back every invoice
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: See the script
- Steps:
  1. Note the total, search PRODUBAI, then empty the box
  2. Read the total again
- Expected Result: Emptying the search box brings back every invoice.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-IM-05-CLEARING-THE-SEARCH-RESTORES-THE-FULL-LIST.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-17)).

### TC-BR-IM-06-SEARCH-MATCHES-PART-OF-A-BUSINESS-NAME — A search for the middle of a Business Name still finds it
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: See the script
- Steps:
  1. Type UBAI AIR (the middle of a name)
  2. Read the Business Name of every row
- Expected Result: A search for the middle of a Business Name still finds it.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-IM-06-SEARCH-MATCHES-PART-OF-A-BUSINESS-NAME.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-17)).

### TC-BR-IM-07-STATUS-FILTER-SHOWS-ONLY-THE-CHOSEN-STATUS — Choosing the status PAID OFFLINE lists only invoices with that Payment Status
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: See the script
- Steps:
  1. Open the Invoice Status filter and choose PAID OFFLINE
  2. Read the Payment Status of every row and the total
- Expected Result: Choosing the status PAID OFFLINE lists only invoices with that Payment Status.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-IM-07-STATUS-FILTER-SHOWS-ONLY-THE-CHOSEN-STATUS.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-17)).

### TC-BR-IM-08-TWO-STATUSES-CAN-BE-CHOSEN-TOGETHER — The status filter takes several statuses and lists invoices of any of them
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: See the script
- Steps:
  1. Choose PAID OFFLINE, then also REJECTED
  2. Read the total and the Payment Status of every row
- Expected Result: The status filter takes several statuses and lists invoices of any of them.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-IM-08-TWO-STATUSES-CAN-BE-CHOSEN-TOGETHER.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-17)).

### TC-BR-IM-09-CLEARING-THE-STATUS-FILTER-RESTORES-THE-LIST — Removing the chosen status brings the full invoice list back
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: See the script
- Steps:
  1. Choose PAID OFFLINE
  2. Click the clear (x) of the status filter and read the total
- Expected Result: Removing the chosen status brings the full invoice list back.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-IM-09-CLEARING-THE-STATUS-FILTER-RESTORES-THE-LIST.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-17)).

### TC-BR-IM-10-STATUS-LIST-HAS-NO-DUPLICATE-OPTIONS — Each invoice status is listed once in the status filter
- Priority: High
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: See the script
- Steps:
  1. Open the Invoice Status filter
  2. Read the list of options and look for a status shown twice
- Expected Result: Each invoice status is listed once in the status filter.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-IM-10-STATUS-LIST-HAS-NO-DUPLICATE-OPTIONS.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-17)). VERIFIED 2026-10-17: PAID and PARTIALLY PAID are each listed twice in the Invoice Status filter (15 options, 13 different). Known defect: the script asserts the correct behaviour and fails until it is fixed.

### TC-BR-IM-11-CURRENCY-FILTER-OFFERS-AED-AND-KEEPS-AED-INVOICES — The Currency filter lists AED and choosing it keeps only AED invoices
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: See the script
- Steps:
  1. Open the Currency filter and read the options
  2. Choose AED and read the Currency of every row
- Expected Result: The Currency filter lists AED and choosing it keeps only AED invoices.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-IM-11-CURRENCY-FILTER-OFFERS-AED-AND-KEEPS-AED-INVOICES.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-17)).

### TC-BR-IM-12-DATE-TYPE-DEFAULTS-TO-INVOICE-DATE — The Date Type filter starts on Invoice Date
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: See the script
- Steps:
  1. Open the Invoice Master tab
  2. Read the Date Type filter
- Expected Result: The Date Type filter starts on Invoice Date.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-IM-12-DATE-TYPE-DEFAULTS-TO-INVOICE-DATE.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-17)).

### TC-BR-IM-13-NEXT-AND-PREVIOUS-MOVE-ONE-PAGE — Next shows rows 11 to 20, Previous goes back to rows 1 to 10
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: See the script
- Steps:
  1. Click Next and read Showing
  2. Click Previous and read Showing
- Expected Result: Next shows rows 11 to 20, Previous goes back to rows 1 to 10.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-IM-13-NEXT-AND-PREVIOUS-MOVE-ONE-PAGE.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-17)).

### TC-BR-IM-14-A-PAGE-NUMBER-OPENS-THAT-PAGE — Clicking page number 3 shows rows 21 to 30
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: See the script
- Steps:
  1. Click page number 3
  2. Read Showing
- Expected Result: Clicking page number 3 shows rows 21 to 30.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-IM-14-A-PAGE-NUMBER-OPENS-THAT-PAGE.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-17)).

### TC-BR-IM-15-FIRST-AND-LAST-BUTTONS-GO-TO-THE-ENDS — Last opens the final page and First returns to rows 1 to 10
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: See the script
- Steps:
  1. Click Last and read Showing
  2. Click First and read Showing
- Expected Result: Last opens the final page and First returns to rows 1 to 10.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-IM-15-FIRST-AND-LAST-BUTTONS-GO-TO-THE-ENDS.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-17)).

### TC-BR-IM-16-PAGING-BUTTONS-ARE-DISABLED-AT-THE-ENDS — First and Previous are disabled on the first page; Next and Last are disabled on the last page
- Priority: High
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: See the script
- Steps:
  1. On page 1 check First and Previous are disabled
  2. Go to the last page and check Next and Last are disabled
- Expected Result: First and Previous are disabled on the first page; Next and Last are disabled on the last page.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-IM-16-PAGING-BUTTONS-ARE-DISABLED-AT-THE-ENDS.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-17)).

### TC-BR-IM-17-PAGE-SIZE-OFFERS-10-20-50-AND-100 — The page-size box offers 10, 20, 50 and 100 and starts on 10
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: See the script
- Steps:
  1. Open the page-size box
  2. Read its options and the starting value
- Expected Result: The page-size box offers 10, 20, 50 and 100 and starts on 10.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-IM-17-PAGE-SIZE-OFFERS-10-20-50-AND-100.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-17)).

### TC-BR-IM-18-CHOOSING-A-PAGE-SIZE-SHOWS-THAT-MANY-ROWS — Choosing 20, 50 or 100 per page shows that many invoice rows
- Priority: High
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: See the script
- Steps:
  1. Choose 20 per page, wait, count the rows
  2. Repeat with 50 and 100
- Expected Result: Choosing 20, 50 or 100 per page shows that many invoice rows.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-IM-18-CHOOSING-A-PAGE-SIZE-SHOWS-THAT-MANY-ROWS.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-17)). VERIFIED 2026-10-17: the label changes to "Showing 1 to 100 of 1201" but the table keeps 10 rows (waited 5 seconds). Known defect: the script asserts the correct behaviour and fails until it is fixed.

### TC-BR-IM-19-COLUMN-MENU-LISTS-ALL-19-COLUMNS-TICKED-WITH-RESET — Add or Remove Column lists the 19 columns all ticked and offers Reset
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: See the script
- Steps:
  1. Open Add or Remove Column
  2. Count the checkboxes and how many are ticked; look for Reset
- Expected Result: Add or Remove Column lists the 19 columns all ticked and offers Reset.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-IM-19-COLUMN-MENU-LISTS-ALL-19-COLUMNS-TICKED-WITH-RESET.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-17)).

### TC-BR-IM-20-UNTICKING-A-COLUMN-HIDES-IT-AND-TICKING-SHOWS-IT — Taking Credit Note out hides its column and putting it back shows it again
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: See the script
- Steps:
  1. Open the Columns menu and untick Credit Note; read the headings
  2. Tick it again; read the headings
- Expected Result: Taking Credit Note out hides its column and putting it back shows it again.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-IM-20-UNTICKING-A-COLUMN-HIDES-IT-AND-TICKING-SHOWS-IT.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-17)).

### TC-BR-IM-21-RESET-RESTORES-EVERY-COLUMN — After taking several columns out, Reset brings all 19 back
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: See the script
- Steps:
  1. Untick Email, Currency and Paid Date (16 columns left)
  2. Click Reset and count the columns
- Expected Result: After taking several columns out, Reset brings all 19 back.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-IM-21-RESET-RESTORES-EVERY-COLUMN.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-17)).

### TC-BR-IM-22-SEARCH-WITH-NO-MATCH-SHOWS-NO-INVOICES-FOUND — A Business Name that does not exist shows No Invoices Found and the page stays usable
- Priority: High
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: See the script
- Steps:
  1. Type ZZZNOSUCHBUSINESS in the search box
  2. Read the page, then clear the box
- Expected Result: A Business Name that does not exist shows No Invoices Found and the page stays usable.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-IM-22-SEARCH-WITH-NO-MATCH-SHOWS-NO-INVOICES-FOUND.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-17)).

### TC-BR-IM-23-SCRIPT-IN-THE-SEARCH-IS-NOT-RUN — Script text typed in the search box is treated as text: no pop-up and no results
- Priority: High
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: See the script
- Steps:
  1. Type <script>alert(1)</script> in the search box
  2. Watch for a pop-up and read the result
- Expected Result: Script text typed in the search box is treated as text: no pop-up and no results.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-IM-23-SCRIPT-IN-THE-SEARCH-IS-NOT-RUN.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-17)).

### TC-BR-IM-24-SQL-TEXT-IN-THE-SEARCH-FINDS-NOTHING-AND-DOES-NOT-BREAK-THE-PAGE — SQL text typed in the search box finds nothing and the list recovers afterwards
- Priority: High
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: See the script
- Steps:
  1. Type ' OR 1=1 -- in the search box
  2. Read the result, then clear the box
- Expected Result: SQL text typed in the search box finds nothing and the list recovers afterwards.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-IM-24-SQL-TEXT-IN-THE-SEARCH-FINDS-NOTHING-AND-DOES-NOT-BREAK-THE-PAGE.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-17)).

### TC-BR-IM-25-A-VERY-LONG-SEARCH-TEXT-IS-HANDLED — A 500-character search is handled without an error and the list recovers
- Priority: Medium
- Type: Edge
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: See the script
- Steps:
  1. Type 500 letters in the search box
  2. Read the result, then clear the box
- Expected Result: A 500-character search is handled without an error and the list recovers.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-IM-25-A-VERY-LONG-SEARCH-TEXT-IS-HANDLED.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-17)).

### TC-BR-IM-26-ARABIC-AND-SPECIAL-CHARACTERS-IN-THE-SEARCH-ARE-HANDLED — Arabic text and symbols in the search find nothing and do not break the page
- Priority: Medium
- Type: Edge
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: See the script
- Steps:
  1. Search Arabic text, then %_&#@!
  2. Read the result each time, then clear the box
- Expected Result: Arabic text and symbols in the search find nothing and do not break the page.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-IM-26-ARABIC-AND-SPECIAL-CHARACTERS-IN-THE-SEARCH-ARE-HANDLED.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-17)).

### TC-BR-IM-27-STATUS-FILTER-STAYS-WHEN-THE-SEARCH-IS-CLEARED — A status filter and a search work together and the filter stays after the search is cleared
- Priority: Medium
- Type: Edge
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: See the script
- Steps:
  1. Choose PAID OFFLINE and note the total
  2. Search a name that does not exist, then clear the search; read the total and statuses
- Expected Result: A status filter and a search work together and the filter stays after the search is cleared.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-IM-27-STATUS-FILTER-STAYS-WHEN-THE-SEARCH-IS-CLEARED.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-17)).

### TC-BR-IM-E2E-01-FILTER-AND-TRIM-THEN-SAVE-SHOWS-THE-REPORT-IN-SAVED-REPORTS — Filter by status, take a column out, save the report, then find it in Saved Reports with that column missing
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: See the script
- Steps:
  1. Choose the status PAID OFFLINE and take the Email column out
  2. Save Report with a name
  3. Open Saved Reports, expand the new card and read its headings and statuses
- Expected Result: Filter by status, take a column out, save the report, then find it in Saved Reports with that column missing.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-IM-E2E-01-FILTER-AND-TRIM-THEN-SAVE-SHOWS-THE-REPORT-IN-SAVED-REPORTS.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-17)).

### TC-BR-IM-E2E-02-DASHBOARD-TO-INVOICE-MASTER-SAVED-REPORTS-AND-BACK — From the dashboard use the side menu to open Reports, go to Saved Reports and back to Invoice Master with the data intact
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: See the script
- Steps:
  1. From the dashboard click Reports in the side menu
  2. Open Saved Reports, then Invoice Master again
  3. Compare the invoice total
- Expected Result: From the dashboard use the side menu to open Reports, go to Saved Reports and back to Invoice Master with the data intact.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-IM-E2E-02-DASHBOARD-TO-INVOICE-MASTER-SAVED-REPORTS-AND-BACK.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-17)).

### TC-BR-IM-E2E-03-SAVE-SCHEDULE-AND-DELETE-A-REPORT-FROM-INVOICE-MASTER — Save a trimmed Invoice Master report, schedule it, see it in the Scheduled panel and delete it
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: See the script
- Steps:
  1. Save a report from the Invoice Master with two columns removed
  2. Schedule it from Saved Reports
  3. Check it moved to the Scheduled panel, then delete it
- Expected Result: Save a trimmed Invoice Master report, schedule it, see it in the Scheduled panel and delete it.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-IM-E2E-03-SAVE-SCHEDULE-AND-DELETE-A-REPORT-FROM-INVOICE-MASTER.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-17)).

### TC-BR-UI-02-CLICKING-A-SAVED-REPORT-NAME-OPENS-NO-NEW-TAB — Clicking the name of a saved report does not open a new tab or leave the page; the report is opened with the arrow
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: See the script
- Steps:
  1. Open Saved Reports
  2. Click the name of a saved report
  3. Check no new tab opened and the page did not change; open the report with the arrow
- Expected Result: Clicking the name of a saved report does not open a new tab or leave the page; the report is opened with the arrow.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-UI-02-CLICKING-A-SAVED-REPORT-NAME-OPENS-NO-NEW-TAB.spec.ts`
- Notes: No manual case (extra (live-UI review 2026-10-17)). VERIFIED 2026-10-17: there is no new tab anywhere on the Saved Reports screen; the report opens in place with the arrow. The manual note about a new tab does not match the live screen.

### TC-BR-BTN-01-SCHEDULE-REPORT-SUCCEEDS-WITH-VALID-DATA — With valid data Schedule Report closes the pop-up, shows a success message and moves the report to the Scheduled panel
- Priority: High
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: All mandatory fields valid
- Steps:
  1. Complete Report Frequency, Schedule Time, Report Name, and Attachment Format validly
  2. Click Schedule Report
- Expected Result: With valid data Schedule Report closes the pop-up, shows a success message and moves the report to the Scheduled panel.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-BTN-01-SCHEDULE-REPORT-SUCCEEDS-WITH-VALID-DATA.spec.ts`
- Notes: Manual: TC_SCHEDBTN_01.

### TC-BR-BTN-02-SCHEDULE-REPORT-IS-BLOCKED-WHEN-A-MANDATORY-FIELD-IS-EMPTY — With the Report Name empty nothing is scheduled and the name is called out
- Priority: High
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: One mandatory field missing (repeat for each)
- Steps:
  1. Leave one mandatory field (Frequency, Time, Name, or Attachment Format) empty/unselected
  2. Click Schedule Report
- Expected Result: With the Report Name empty nothing is scheduled and the name is called out.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-BTN-02-SCHEDULE-REPORT-IS-BLOCKED-WHEN-A-MANDATORY-FIELD-IS-EMPTY.spec.ts`
- Notes: Manual: TC_SCHEDBTN_02. LIVE: only the Report Name can be empty (frequency and format are preselected). The empty time is BR-TIME-02.

### TC-BR-BTN-03-CANCEL-CLOSES-THE-POPUP-WITHOUT-SCHEDULING — Cancel closes the pop-up, sends nothing and leaves the report unscheduled
- Priority: High
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: Partially or fully filled form
- Steps:
  1. Fill in some or all scheduling fields
  2. Click Cancel
- Expected Result: Cancel closes the pop-up, sends nothing and leaves the report unscheduled.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-BTN-03-CANCEL-CLOSES-THE-POPUP-WITHOUT-SCHEDULING.spec.ts`
- Notes: Manual: TC_SCHEDBTN_03.

### TC-BR-BTN-04-DOUBLE-CLICK-ON-SCHEDULE-REPORT-CREATES-ONE-SCHEDULE — A double-click on Schedule Report sends one request and creates one schedule
- Priority: Medium
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: Valid data, rapid double-click
- Steps:
  1. Complete all mandatory fields validly
  2. Click Schedule Report
  3. Immediately click again before the first request completes
- Expected Result: A double-click on Schedule Report sends one request and creates one schedule.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-BTN-04-DOUBLE-CLICK-ON-SCHEDULE-REPORT-CREATES-ONE-SCHEDULE.spec.ts`
- Notes: Manual: TC_SCHEDBTN_04.

### TC-BR-BTN-05-A-DROPPED-CONNECTION-LEAVES-NO-HALF-SCHEDULE-AND-RETRY-WORKS — When the connection drops while scheduling nothing is created and the same pop-up can be submitted again
- Priority: High
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: Valid data, simulated network drop
- Steps:
  1. Complete all mandatory fields validly
  2. Click Schedule Report
  3. Simulate a network disconnect immediately after submission
- Expected Result: When the connection drops while scheduling nothing is created and the same pop-up can be submitted again.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-BTN-05-A-DROPPED-CONNECTION-LEAVES-NO-HALF-SCHEDULE-AND-RETRY-WORKS.spec.ts`
- Notes: Manual: TC_SCHEDBTN_05.

### TC-BR-BTN-06-SUCCESS-MESSAGE-IS-CLEAR — The message after scheduling clearly says the report was scheduled
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: N/A
- Steps:
  1. Successfully create a schedule
  2. Read the exact success confirmation message
- Expected Result: The message after scheduling clearly says the report was scheduled.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-BTN-06-SUCCESS-MESSAGE-IS-CLEAR.spec.ts`
- Notes: Manual: TC_SCHEDBTN_06.

### TC-BR-RULE-01-ONLY-SAVED-REPORTS-CAN-BE-SCHEDULED — Every Saved Reports card offers Schedule; the unsaved Invoice Master and the already scheduled cards do not
- Priority: High
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: Unsaved report
- Steps:
  1. Attempt to schedule a report configuration that has not been explicitly saved
- Expected Result: Every Saved Reports card offers Schedule; the unsaved Invoice Master and the already scheduled cards do not.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-RULE-01-ONLY-SAVED-REPORTS-CAN-BE-SCHEDULED.spec.ts`
- Notes: Manual: TC_BR_01.

### TC-BR-RULE-02-A-SCHEDULE-CANNOT-BE-STARTED-WITHOUT-A-REPORT — The Create Schedule Report pop-up is only reachable from a report card, never on its own
- Priority: High
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: No report selected
- Steps:
  1. Attempt to access the Schedule Report popup without first selecting a saved report
- Expected Result: The Create Schedule Report pop-up is only reachable from a report card, never on its own.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-RULE-02-A-SCHEDULE-CANNOT-BE-STARTED-WITHOUT-A-REPORT.spec.ts`
- Notes: Manual: TC_BR_02.

### TC-BR-RULE-03-EVERY-MANDATORY-SCHEDULE-FIELD-IS-ENFORCED — Leaving out the Report Name or the Schedule Time (one at a time) blocks the schedule
- Priority: High
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: One mandatory field missing per run
- Steps:
  1. Leave exactly one of Report Frequency, Schedule Time, Report Name, or Attachment Format empty at a time (4 separate test runs)
  2. Attempt to schedule each time
- Expected Result: Leaving out the Report Name or the Schedule Time (one at a time) blocks the schedule.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-RULE-03-EVERY-MANDATORY-SCHEDULE-FIELD-IS-ENFORCED.spec.ts`
- Notes: Manual: TC_BR_03. LIVE: the Report Name is enforced; an empty Schedule Time is accepted (see BR-TIME-02). Frequency and Attachment Format are always preselected. Known defect: the script asserts the correct behaviour and fails until it is fixed.

### TC-BR-E2E-02-NEW-SCHEDULE-APPEARS-IN-THE-SCHEDULED-PANEL — A new schedule shows the card in the Scheduled panel with Refresh, Unschedule and Delete icons
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: N/A
- Steps:
  1. Create a new schedule
  2. Navigate back to the Saved Reports tab
- Expected Result: A new schedule shows the card in the Scheduled panel with Refresh, Unschedule and Delete icons.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-E2E-02-NEW-SCHEDULE-APPEARS-IN-THE-SCHEDULED-PANEL.spec.ts`
- Notes: Manual: TC_E2E_02.

### TC-BR-E2E-03-AN-EXISTING-SCHEDULE-CAN-BE-EDITED — Change the frequency and time of an existing schedule
- Priority: High
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); not executed (see Notes).
- Test Data: Updated Frequency/Time
- Steps:
  1. Open an existing schedule for editing
  2. Change the Frequency and Schedule Time
  3. Save the changes
  4. Verify the next execution follows the new configuration
- Expected Result: Change the frequency and time of an existing schedule.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/Not Executed/BR-E2E-03-AN-EXISTING-SCHEDULE-CAN-BE-EDITED.spec.ts`
- Notes: Manual: TC_E2E_03. NOT EXECUTED: The live Scheduled card only has Refresh, Unschedule and Delete: there is no way to edit a schedule, so the manual case does not apply. Owner to confirm whether Edit is planned.

### TC-BR-E2E-04-DELETING-A-SCHEDULED-REPORT-IS-HANDLED-END-TO-END — Deleting a report that is scheduled removes it from both panels and the server confirms the delete
- Priority: High
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: Scheduled report deleted
- Steps:
  1. Create a schedule for a saved report
  2. Delete the underlying saved report
  3. Verify the schedule and future executions
- Expected Result: Deleting a report that is scheduled removes it from both panels and the server confirms the delete.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-E2E-04-DELETING-A-SCHEDULED-REPORT-IS-HANDLED-END-TO-END.spec.ts`
- Notes: Manual: TC_E2E_04.

### TC-BR-TIME-04-SCHEDULE-TIME-STATES-ITS-TIMEZONE — The Create Schedule Report pop-up tells the user which timezone the Schedule Time is read in
- Priority: Medium
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: Schedule Time: 09:00 AM (user's local time)
- Steps:
  1. Set a Schedule Time
  2. Verify the actual execution time against the user's expected local timezone
- Expected Result: The Create Schedule Report pop-up tells the user which timezone the Schedule Time is read in.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-TIME-04-SCHEDULE-TIME-STATES-ITS-TIMEZONE.spec.ts`
- Notes: Manual: TC_SCHED_TIME_04. VERIFIED 2026-10-16 with a real e-mail: the server runs the schedule on a UTC clock (a report set for 10:10 was generated at 10:10 UTC, 15:40 India time) and the pop-up says nothing about it. Known defect: the script asserts the correct behaviour and fails until it is fixed.

### TC-BR-MAIL-01-SCHEDULED-REPORT-MAIL-ARRIVES-AT-THE-CONFIGURED-TIME — The e-mail is generated in the configured minute and delivered right after it, not earlier and not late
- Priority: High
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); not executed (see Notes).
- Test Data: Schedule Time: near-future test time
- Steps:
  1. Create a schedule for a specific time (e.g., 2 minutes from now, for test purposes)
  2. Wait for the scheduled time to pass
  3. Check the configured recipient's inbox
- Expected Result: The e-mail is generated in the configured minute and delivered right after it, not earlier and not late.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/Not Executed/BR-MAIL-01-SCHEDULED-REPORT-MAIL-ARRIVES-AT-THE-CONFIGURED-TIME.spec.ts`
- Notes: Manual: TC_EMAIL_01. Real mail from the buyer inbox in yopmail; the Schedule Time is read on a UTC clock. NOT EXECUTED: Needs to read the buyer e-mail in yopmail, which now shows a Cloudflare "Verify you are human" check that automation must not bypass. Verify by hand (open yopmail miltonbuyers, check the mail). The script body is kept and can run again if the check is ever cleared by the owner.

### TC-BR-MAIL-02-MAIL-CONTAINS-NAME-DATE-MESSAGE-AND-ATTACHMENT — The e-mail carries the Report Name, the generated date and time, the typed Message and the attachment in the chosen format
- Priority: High
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); not executed (see Notes).
- Test Data: N/A
- Steps:
  1. Receive a scheduled report email
  2. Inspect its contents
- Expected Result: The e-mail carries the Report Name, the generated date and time, the typed Message and the attachment in the chosen format.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/Not Executed/BR-MAIL-02-MAIL-CONTAINS-NAME-DATE-MESSAGE-AND-ATTACHMENT.spec.ts`
- Notes: Manual: TC_EMAIL_02. VERIFIED 2026-10-16: the e-mail has the Report Name, the date and the PDF, but NOT the time and NOT the typed Message. NOT EXECUTED: Needs to read the buyer e-mail in yopmail, which now shows a Cloudflare "Verify you are human" check that automation must not bypass. Verify by hand (open yopmail miltonbuyers, check the mail). The script body is kept and can run again if the check is ever cleared by the owner. Known defect: the script asserts the correct behaviour and fails until it is fixed.

### TC-BR-MAIL-03-MAIL-GOES-ONLY-TO-THE-BUYER-INBOX — The mail reaches the buyer account's inbox and not the supplier account's inbox
- Priority: High
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); not executed (see Notes).
- Test Data: Configured recipient: buyer.finance@example.com
- Steps:
  1. Configure a schedule for a specific recipient email
  2. Verify no other unintended recipients receive the email
- Expected Result: The mail reaches the buyer account's inbox and not the supplier account's inbox.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/Not Executed/BR-MAIL-03-MAIL-GOES-ONLY-TO-THE-BUYER-INBOX.spec.ts`
- Notes: Manual: TC_EMAIL_03. The pop-up has no recipient field: the mail goes to the e-mail of the logged-in buyer. Only one other inbox can be checked. NOT EXECUTED: Needs to read the buyer e-mail in yopmail, which now shows a Cloudflare "Verify you are human" check that automation must not bypass. Verify by hand (open yopmail miltonbuyers, check the mail). The script body is kept and can run again if the check is ever cleared by the owner.

### TC-BR-MAIL-04-MAIL-WITHOUT-A-MESSAGE-IS-STILL-SENT-AND-CLEAN — With no Message typed the e-mail is still sent, with no empty or broken text
- Priority: Low
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); not executed (see Notes).
- Test Data: Message: (empty)
- Steps:
  1. Create a schedule with the Message field left empty
  2. Inspect the resulting email
- Expected Result: With no Message typed the e-mail is still sent, with no empty or broken text.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/Not Executed/BR-MAIL-04-MAIL-WITHOUT-A-MESSAGE-IS-STILL-SENT-AND-CLEAN.spec.ts`
- Notes: Manual: TC_EMAIL_04. NOT EXECUTED: Needs to read the buyer e-mail in yopmail, which now shows a Cloudflare "Verify you are human" check that automation must not bypass. Verify by hand (open yopmail miltonbuyers, check the mail). The script body is kept and can run again if the check is ever cleared by the owner.

### TC-BR-MAIL-05-DAILY-SCHEDULE-KEEPS-SENDING-EVERY-DAY — A Daily, Weekly or Monthly schedule sends a mail at each interval
- Priority: High
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); not executed (see Notes).
- Test Data: Frequency: Daily
- Steps:
  1. Create a Daily schedule
  2. Verify an email is received each day at the configured time over several days
- Expected Result: A Daily, Weekly or Monthly schedule sends a mail at each interval.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/Not Executed/BR-MAIL-05-DAILY-SCHEDULE-KEEPS-SENDING-EVERY-DAY.spec.ts`
- Notes: Manual: TC_EMAIL_05. NOT EXECUTED: Needs a mail on each of several days (and weeks / months for the other frequencies); a test run lasts minutes. Only the first delivery is automated (BR-MAIL-01).

### TC-BR-MAIL-06-EDITING-A-SCHEDULE-CHANGES-FUTURE-MAILS — After editing a schedule the next mails follow the new setting
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); not executed (see Notes).
- Test Data: Edited schedule: new time/frequency
- Steps:
  1. Create a schedule
  2. After at least one execution, edit the schedule (e.g., change time or frequency)
  3. Observe subsequent executions
- Expected Result: After editing a schedule the next mails follow the new setting.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/Not Executed/BR-MAIL-06-EDITING-A-SCHEDULE-CHANGES-FUTURE-MAILS.spec.ts`
- Notes: Manual: TC_EMAIL_06. NOT EXECUTED: The live Scheduled card has no Edit action (only Refresh, Unschedule, Delete), so a schedule cannot be edited. Owner to confirm whether Edit is planned.

### TC-BR-MAIL-07-A-FAILED-REPORT-GENERATION-IS-NOT-SILENT — When the report cannot be generated the system retries, logs or tells the user
- Priority: Medium
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); not executed (see Notes).
- Test Data: Simulated generation failure
- Steps:
  1. Simulate a report generation failure at the scheduled time (e.g., underlying data source error)
- Expected Result: When the report cannot be generated the system retries, logs or tells the user.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/Not Executed/BR-MAIL-07-A-FAILED-REPORT-GENERATION-IS-NOT-SILENT.spec.ts`
- Notes: Manual: TC_EMAIL_07. NOT EXECUTED: A failure of the report generator at the scheduled time cannot be provoked from the screen or answered locally (it happens on the server). Needs a back-office / log check.

### TC-BR-MAIL-08-DELETING-THE-REPORT-STOPS-ITS-MAIL — A report that is scheduled and then deleted sends no mail at the scheduled time
- Priority: High
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); not executed (see Notes).
- Test Data: Scheduled report, then deleted
- Steps:
  1. Create a schedule for a saved report
  2. Delete that saved report
  3. Wait past the next scheduled execution time
- Expected Result: A report that is scheduled and then deleted sends no mail at the scheduled time.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/Not Executed/BR-MAIL-08-DELETING-THE-REPORT-STOPS-ITS-MAIL.spec.ts`
- Notes: Manual: TC_ACTION_03 and TC_E2E_04 (e-mail side). Waits past the scheduled minute and checks that nothing arrives. NOT EXECUTED: Needs to read the buyer e-mail in yopmail, which now shows a Cloudflare "Verify you are human" check that automation must not bypass. Verify by hand (open yopmail miltonbuyers, check the mail). The script body is kept and can run again if the check is ever cleared by the owner.

### TC-BR-FMTEXT-01-PDF-ATTACHMENT-IS-A-REAL-.PDF-FILE — Choosing .pdf sends an attachment that is a real .pdf file
- Priority: High
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); not executed (see Notes).
- Test Data: Attachment Format: PDF
- Steps:
  1. Select Attachment Format = PDF
  2. Complete scheduling
  3. Inspect the generated email attachment
- Expected Result: Choosing .pdf sends an attachment that is a real .pdf file.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/Not Executed/BR-FMTEXT-01-PDF-ATTACHMENT-IS-A-REAL-.PDF-FILE.spec.ts`
- Notes: Manual: TC_SCHED_FORMAT_EXT01. NOT EXECUTED: Needs to read the buyer e-mail in yopmail, which now shows a Cloudflare "Verify you are human" check that automation must not bypass. Verify by hand (open yopmail miltonbuyers, check the mail). The script body is kept and can run again if the check is ever cleared by the owner.

### TC-BR-FMTEXT-02-XLSX-ATTACHMENT-IS-A-REAL-.XLSX-FILE — Choosing .xlsx sends an attachment that is a real .xlsx file
- Priority: High
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); not executed (see Notes).
- Test Data: Attachment Format: Excel (.xlsx)
- Steps:
  1. Select Attachment Format = Excel
  2. Complete scheduling
  3. Inspect the generated email attachment
- Expected Result: Choosing .xlsx sends an attachment that is a real .xlsx file.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/Not Executed/BR-FMTEXT-02-XLSX-ATTACHMENT-IS-A-REAL-.XLSX-FILE.spec.ts`
- Notes: Manual: TC_SCHED_FORMAT_EXT02. NOT EXECUTED: Needs to read the buyer e-mail in yopmail, which now shows a Cloudflare "Verify you are human" check that automation must not bypass. Verify by hand (open yopmail miltonbuyers, check the mail). The script body is kept and can run again if the check is ever cleared by the owner.

### TC-BR-FMTEXT-03-CSV-ATTACHMENT-IS-A-REAL-.CSV-FILE — Choosing .csv sends an attachment that is a real .csv file
- Priority: High
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); not executed (see Notes).
- Test Data: Attachment Format: CSV
- Steps:
  1. Select Attachment Format = CSV
  2. Complete scheduling
  3. Inspect the generated email attachment
- Expected Result: Choosing .csv sends an attachment that is a real .csv file.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/Not Executed/BR-FMTEXT-03-CSV-ATTACHMENT-IS-A-REAL-.CSV-FILE.spec.ts`
- Notes: Manual: TC_SCHED_FORMAT_EXT03. NOT EXECUTED: Needs to read the buyer e-mail in yopmail, which now shows a Cloudflare "Verify you are human" check that automation must not bypass. Verify by hand (open yopmail miltonbuyers, check the mail). The script body is kept and can run again if the check is ever cleared by the owner.

### TC-BR-RULE-04-REPORT-IS-NOT-GENERATED-BEFORE-THE-CONFIGURED-TIME — No mail arrives before the configured minute; the report is generated in it
- Priority: Medium
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); not executed (see Notes).
- Test Data: Schedule Time: 1 hour from now
- Steps:
  1. Create a schedule for a specific future time
  2. Verify no report is generated/sent before that time
- Expected Result: No mail arrives before the configured minute; the report is generated in it.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/Not Executed/BR-RULE-04-REPORT-IS-NOT-GENERATED-BEFORE-THE-CONFIGURED-TIME.spec.ts`
- Notes: Manual: TC_BR_04. NOT EXECUTED: Needs to read the buyer e-mail in yopmail, which now shows a Cloudflare "Verify you are human" check that automation must not bypass. Verify by hand (open yopmail miltonbuyers, check the mail). The script body is kept and can run again if the check is ever cleared by the owner.

### TC-BR-RULE-05-EACH-MAIL-HAS-EXACTLY-THE-CHOSEN-FORMAT — Three reports scheduled as .pdf, .xlsx and .csv each arrive with exactly that format, never a fallback
- Priority: Medium
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); not executed (see Notes).
- Test Data: PDF, Excel, CSV schedules
- Steps:
  1. Create schedules with each of the 3 attachment formats
  2. Verify each generated email's attachment format matches what was selected
- Expected Result: Three reports scheduled as .pdf, .xlsx and .csv each arrive with exactly that format, never a fallback.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/Not Executed/BR-RULE-05-EACH-MAIL-HAS-EXACTLY-THE-CHOSEN-FORMAT.spec.ts`
- Notes: Manual: TC_BR_05. NOT EXECUTED: Needs to read the buyer e-mail in yopmail, which now shows a Cloudflare "Verify you are human" check that automation must not bypass. Verify by hand (open yopmail miltonbuyers, check the mail). The script body is kept and can run again if the check is ever cleared by the owner.

### TC-BR-RULE-06-SCHEDULE-KEEPS-RUNNING-UNTIL-CHANGED-OR-DELETED — A recurring schedule keeps running across many cycles until changed or deleted
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); not executed (see Notes).
- Test Data: Recurring schedule, no changes made
- Steps:
  1. Create a recurring schedule
  2. Do not modify or delete it
  3. Verify it continues executing across multiple cycles
- Expected Result: A recurring schedule keeps running across many cycles until changed or deleted.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/Not Executed/BR-RULE-06-SCHEDULE-KEEPS-RUNNING-UNTIL-CHANGED-OR-DELETED.spec.ts`
- Notes: Manual: TC_BR_06. NOT EXECUTED: Needs several days of real time. The schedule stays listed as active until it is unscheduled (BR-E2E-02) but its repeated runs cannot be observed in a test.

### TC-BR-E2E-01-FULL-FLOW-DASHBOARD-TO-MAIL — Dashboard, side menu Reports, Saved Reports, Schedule, success message, report moves to Scheduled and the mail arrives with the attachment
- Priority: High
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); not executed (see Notes).
- Test Data: Complete valid scheduling data
- Steps:
  1. Navigate: Reports -> Saved Reports
  2. Select a saved report
  3. Click Schedule icon
  4. Enter all scheduling details validly
  5. Click Schedule Report
  6. Verify success confirmation
  7. Wait for the scheduled time and verify email delivery
- Expected Result: Dashboard, side menu Reports, Saved Reports, Schedule, success message, report moves to Scheduled and the mail arrives with the attachment.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/Not Executed/BR-E2E-01-FULL-FLOW-DASHBOARD-TO-MAIL.spec.ts`
- Notes: Manual: TC_E2E_01. NOT EXECUTED: Needs to read the buyer e-mail in yopmail, which now shows a Cloudflare "Verify you are human" check that automation must not bypass. Verify by hand (open yopmail miltonbuyers, check the mail). The script body is kept and can run again if the check is ever cleared by the owner.

### TC-BR-BULK-05-BULK-DELETE-ASKS-FOR-CONFIRMATION-AND-CAN-BE-CANCELLED — Bulk Delete asks "Do you want to delete all selected reports?" and Cancel keeps every selected report
- Priority: High
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: Multiple reports selected, bulk delete
- Steps:
  1. Select multiple reports
  2. Attempt a bulk delete action
- Expected Result: Bulk Delete asks "Do you want to delete all selected reports?" and Cancel keeps every selected report.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-BULK-05-BULK-DELETE-ASKS-FOR-CONFIRMATION-AND-CAN-BE-CANCELLED.spec.ts`
- Notes: Manual: TC_BULK_05.

### TC-BR-LIST-07-REPORT-NAME-WITH-MARKUP-IS-SHOWN-AS-PLAIN-TEXT — A report named with HTML (an image tag) is shown as text on its card and runs nothing
- Priority: Medium
- Type: Edge
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: See the script
- Steps:
  1. Save a report whose name contains an HTML image tag
  2. Open Saved Reports and read the card title
  3. Look for an image element and for pop-ups
- Expected Result: A report named with HTML (an image tag) is shown as text on its card and runs nothing.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-LIST-07-REPORT-NAME-WITH-MARKUP-IS-SHOWN-AS-PLAIN-TEXT.spec.ts`
- Notes: No manual case (extra (live-UI review)). The account already holds reports named <script>alert(123)</script>: they are listed as text.

### TC-BR-ACT-08-UNSCHEDULE-MOVES-THE-REPORT-BACK-TO-SAVED — Unschedule moves a scheduled report back to the Saved panel and says "Report Unscheduled successfully"
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: See the script
- Steps:
  1. Schedule a saved report
  2. Click the Unschedule icon on its card in the Scheduled panel
  3. Read the message and check the report is back in the Saved panel
- Expected Result: Unschedule moves a scheduled report back to the Saved panel and says "Report Unscheduled successfully".
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-ACT-08-UNSCHEDULE-MOVES-THE-REPORT-BACK-TO-SAVED.spec.ts`
- Notes: No manual case (extra (live-UI review)).

### TC-BR-ACT-09-UNSCHEDULE-ASKS-FOR-CONFIRMATION — Unschedule asks to be confirmed, as Delete does
- Priority: High
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: See the script
- Steps:
  1. Schedule a saved report
  2. Click Unschedule
  3. Check whether a confirmation is asked first
- Expected Result: Unschedule asks to be confirmed, as Delete does.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-ACT-09-UNSCHEDULE-ASKS-FOR-CONFIRMATION.spec.ts`
- Notes: No manual case (extra (live-UI review)). LIVE: Unschedule runs at once (no question) while Delete asks "Delete Report?". Known defect: the script asserts the correct behaviour and fails until it is fixed.

### TC-BR-ACT-10-REFRESH-RELOADS-THE-REPORT-DATA — Refresh on a scheduled card reloads its data without an error and keeps the page working
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: See the script
- Steps:
  1. Schedule a saved report
  2. Click the Refresh icon on its scheduled card
  3. Check the data is requested again and nothing breaks
- Expected Result: Refresh on a scheduled card reloads its data without an error and keeps the page working.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-ACT-10-REFRESH-RELOADS-THE-REPORT-DATA.spec.ts`
- Notes: No manual case (extra (live-UI review)).

### TC-BR-ACT-11-ADJUST-PANEL-CHANGES-THE-PANEL-HEIGHT-AND-BACK — The Adjust Panel icon makes a panel taller and a second click brings it back
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: See the script
- Steps:
  1. Open Saved Reports
  2. Click the Adjust Panel icon twice
  3. Check the panel gets taller and then returns
- Expected Result: The Adjust Panel icon makes a panel taller and a second click brings it back.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-ACT-11-ADJUST-PANEL-CHANGES-THE-PANEL-HEIGHT-AND-BACK.spec.ts`
- Notes: No manual case (extra (live-UI review)).

### TC-BR-BULK-06-BULK-UNSCHEDULE-NAMES-THE-COUNT-AND-ASKS-FOR-CONFIRMATION — Selecting 2 scheduled reports offers "Unschedule Selected (2)" and asks for confirmation before removing them
- Priority: High
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: See the script
- Steps:
  1. Schedule two reports and tick both in the Scheduled panel
  2. Open Bulk Action and read the option
  3. Choose Unschedule Selected and check whether a confirmation is asked
- Expected Result: Selecting 2 scheduled reports offers "Unschedule Selected (2)" and asks for confirmation before removing them.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-BULK-06-BULK-UNSCHEDULE-NAMES-THE-COUNT-AND-ASKS-FOR-CONFIRMATION.spec.ts`
- Notes: No manual case (extra (live-UI review)). LIVE: bulk Unschedule runs at once without a question. Known defect: the script asserts the correct behaviour and fails until it is fixed.

### TC-BR-BULK-07-BULK-SCHEDULE-SCHEDULES-ALL-SELECTED-REPORTS-TOGETHER — Bulk Schedule opens the pop-up once and schedules both selected reports with one request
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: See the script
- Steps:
  1. Tick two saved reports
  2. Bulk Action, Schedule
  3. Fill the pop-up once and press Schedule Report; check one request covers both
- Expected Result: Bulk Schedule opens the pop-up once and schedules both selected reports with one request.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-BULK-07-BULK-SCHEDULE-SCHEDULES-ALL-SELECTED-REPORTS-TOGETHER.spec.ts`
- Notes: No manual case (extra (live-UI review)).

### TC-BR-SAVE-01-SAVE-REPORT-NEEDS-A-NAME — Save Report with an empty name saves nothing
- Priority: High
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: See the script
- Steps:
  1. Open the Invoice Master and Save Report
  2. Press Save Report with the name empty
  3. Check nothing is saved
- Expected Result: Save Report with an empty name saves nothing.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-SAVE-01-SAVE-REPORT-NEEDS-A-NAME.spec.ts`
- Notes: No manual case (extra (live-UI review)).

### TC-BR-SAVE-02-SAVE-REPORT-NAME-IS-LIMITED-TO-50-CHARACTERS — The Save Report name box takes at most 50 characters
- Priority: Medium
- Type: Edge
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: See the script
- Steps:
  1. Open Save Report
  2. Type 60 characters in the name
  3. Check the box keeps at most 50
- Expected Result: The Save Report name box takes at most 50 characters.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-SAVE-02-SAVE-REPORT-NAME-IS-LIMITED-TO-50-CHARACTERS.spec.ts`
- Notes: No manual case (extra (live-UI review)).

### TC-BR-SAVE-03-SAVE-REPORT-CLOSES-WITHOUT-SAVING — Closing the Save Report dialog saves nothing
- Priority: High
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: See the script
- Steps:
  1. Open Save Report and type a name
  2. Close the dialog without saving
  3. Check nothing was saved
- Expected Result: Closing the Save Report dialog saves nothing.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-SAVE-03-SAVE-REPORT-CLOSES-WITHOUT-SAVING.spec.ts`
- Notes: No manual case (extra (live-UI review)).

### TC-BR-NAME-07-A-REPORT-NAME-OF-SPACES-ONLY-IS-REFUSED — A Report Name made only of spaces is treated as empty: "Report Name is required" and nothing is scheduled
- Priority: High
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: See the script
- Steps:
  1. Open the Schedule pop-up
  2. Type three spaces as Report Name and press Schedule Report
  3. Check whether it is scheduled
- Expected Result: A Report Name made only of spaces is treated as empty: "Report Name is required" and nothing is scheduled.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-NAME-07-A-REPORT-NAME-OF-SPACES-ONLY-IS-REFUSED.spec.ts`
- Notes: No manual case (extra (live-UI review)). LIVE: three spaces are accepted and sent as the name. Known defect: the script asserts the correct behaviour and fails until it is fixed.

### TC-BR-NAME-08-SPECIAL-CHARACTERS-AND-ARABIC-IN-THE-REPORT-NAME-ARE-ACCEPTED — A name with punctuation and Arabic letters is accepted and sent unchanged
- Priority: Medium
- Type: Edge
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: See the script
- Steps:
  1. Open the Schedule pop-up
  2. Type a name with punctuation and Arabic letters and schedule
  3. Check the name is sent unchanged
- Expected Result: A name with punctuation and Arabic letters is accepted and sent unchanged.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-NAME-08-SPECIAL-CHARACTERS-AND-ARABIC-IN-THE-REPORT-NAME-ARE-ACCEPTED.spec.ts`
- Notes: No manual case (extra (live-UI review)).

### TC-BR-TIME-05-MIDNIGHT-NOON-AND-LAST-MINUTE-ARE-SENT-CORRECTLY — 12:00 AM, 12:00 PM and 11:59 PM are sent as 00:00, 12:00 and 23:59
- Priority: Medium
- Type: Edge
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: See the script
- Steps:
  1. Schedule three reports at 12:00 AM, 12:00 PM and 11:59 PM
  2. Read the time sent with each request
- Expected Result: 12:00 AM, 12:00 PM and 11:59 PM are sent as 00:00, 12:00 and 23:59.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-TIME-05-MIDNIGHT-NOON-AND-LAST-MINUTE-ARE-SENT-CORRECTLY.spec.ts`
- Notes: No manual case (extra (live-UI review)).

### TC-BR-FREQ-05-WEEKLY-AND-MONTHLY-ASK-WHICH-DAY — Weekly offers the seven days of the week and Monthly offers the 12 months and the days 1 to 31
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: See the script
- Steps:
  1. Open the Schedule pop-up
  2. Choose Weekly, then Monthly
  3. Read the extra lists that appear
- Expected Result: Weekly offers the seven days of the week and Monthly offers the 12 months and the days 1 to 31.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-FREQ-05-WEEKLY-AND-MONTHLY-ASK-WHICH-DAY.spec.ts`
- Notes: No manual case (extra (live-UI review)).

### TC-BR-POP-06-THE-X-AND-CANCEL-CLOSE-THE-SCHEDULE-POPUP — The red X closes the Create Schedule Report pop-up without scheduling
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: See the script
- Steps:
  1. Open the Schedule pop-up and type a name
  2. Click the red X
  3. Check nothing was scheduled
- Expected Result: The red X closes the Create Schedule Report pop-up without scheduling.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-POP-06-THE-X-AND-CANCEL-CLOSE-THE-SCHEDULE-POPUP.spec.ts`
- Notes: No manual case (extra (live-UI review)).

### TC-BR-GUARD-01-SIGNED-OUT-VISIT-GOES-TO-LOGIN — Opening the Reports page without being signed in goes to the login page and shows no reports
- Priority: High
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: See the script
- Steps:
  1. Open /freightForwarders/report with no login
  2. Check the page that loads
- Expected Result: Opening the Reports page without being signed in goes to the login page and shows no reports.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-GUARD-01-SIGNED-OUT-VISIT-GOES-TO-LOGIN.spec.ts`
- Notes: No manual case (extra (live-UI review)).

### TC-BR-API-01-A-FAILING-REPORT-LIST-SHOWS-AN-ERROR-NOT-AN-EMPTY-LIST — When the report list cannot be loaded the page shows an error, not a quiet empty panel
- Priority: High
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: See the script
- Steps:
  1. Make the report list fail with HTTP 500 (simulated locally)
  2. Open Saved Reports
  3. Read the page
- Expected Result: When the report list cannot be loaded the page shows an error, not a quiet empty panel.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-API-01-A-FAILING-REPORT-LIST-SHOWS-AN-ERROR-NOT-AN-EMPTY-LIST.spec.ts`
- Notes: No manual case (extra (live-UI review)). Failure simulated locally; nothing is written. Known defect: the script asserts the correct behaviour and fails until it is fixed.

### TC-BR-API-02-A-SCHEDULE-REQUEST-ERROR-IS-SHOWN-AND-CREATES-NOTHING — When the server fails (HTTP 500) while scheduling, a message is shown and the report stays unscheduled
- Priority: High
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: See the script
- Steps:
  1. Make the schedule request fail with HTTP 500 (simulated locally)
  2. Press Schedule Report
  3. Read the page and check nothing was scheduled
- Expected Result: When the server fails (HTTP 500) while scheduling, a message is shown and the report stays unscheduled.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-API-02-A-SCHEDULE-REQUEST-ERROR-IS-SHOWN-AND-CREATES-NOTHING.spec.ts`
- Notes: No manual case (extra (live-UI review)). The failure is simulated locally; nothing is written. LIVE: the pop-up shows no message at all when the schedule request fails. Known defect: the script asserts the correct behaviour and fails until it is fixed.

### TC-BR-RESP-01-REPORTS-PAGE-FITS-A-PHONE-SCREEN — On a phone-sized screen the Saved Reports tab has no sideways scroll and its panels can be reached
- Priority: Medium
- Type: Edge
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: See the script
- Steps:
  1. Open Saved Reports on a 390 x 844 screen
  2. Check for sideways scrolling and that the panels can be reached
- Expected Result: On a phone-sized screen the Saved Reports tab has no sideways scroll and its panels can be reached.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-RESP-01-REPORTS-PAGE-FITS-A-PHONE-SCREEN.spec.ts`
- Notes: No manual case (extra (live-UI review)).

### TC-BR-UI-01-SAVED-REPORTS-TAB-LABELS-AND-ICONS — The Saved Reports tab shows both panel titles, Select All, Bulk Action and Adjust Panel, and each card icon has a hover title
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: See the script
- Steps:
  1. Open Saved Reports
  2. Read both panel titles, Select All, Bulk Action, Adjust Panel and the card icon titles
- Expected Result: The Saved Reports tab shows both panel titles, Select All, Bulk Action and Adjust Panel, and each card icon has a hover title.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-UI-01-SAVED-REPORTS-TAB-LABELS-AND-ICONS.spec.ts`
- Notes: No manual case (extra (live-UI review)).

### TC-BR-SAVE-04-A-REPORT-SAVED-FROM-THE-UNTOUCHED-VIEW-HAS-DATA — A report saved from the untouched Invoice Master view (after the table has loaded) shows its data when opened
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: See the script
- Steps:
  1. Open the Invoice Master and wait for the table to load
  2. Save Report without choosing columns
  3. Open the report in Saved Reports and read its preview
- Expected Result: A report saved from the untouched Invoice Master view (after the table has loaded) shows its data when opened.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-SAVE-04-A-REPORT-SAVED-FROM-THE-UNTOUCHED-VIEW-HAS-DATA.spec.ts`
- Notes: No manual case (extra (live-UI review)).

### TC-BR-SAVE-05-SAVING-WHILE-THE-TABLE-IS-STILL-LOADING-IS-HANDLED — Pressing Save Report before the Invoice Master table has loaded does not save an empty report
- Priority: High
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: See the script
- Steps:
  1. Slow the table data (simulated locally)
  2. Open the Invoice Master and press Save Report straight away
  3. Check whether a report without columns is saved
- Expected Result: Pressing Save Report before the Invoice Master table has loaded does not save an empty report.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-SAVE-05-SAVING-WHILE-THE-TABLE-IS-STILL-LOADING-IS-HANDLED.spec.ts`
- Notes: No manual case (extra (live-UI review)). LIVE: with the table still loading the report is saved with an empty column list, so its preview is 1,201 blank rows with no headings. Known defect: the script asserts the correct behaviour and fails until it is fixed.

### TC-BR-FREQ-06-WEEKLY-SCHEDULE-SENDS-THE-CHOSEN-DAY — A Weekly schedule for Friday is sent with the day Friday
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: See the script
- Steps:
  1. Choose Weekly and the day Friday
  2. Schedule
  3. Check the request carries Friday
- Expected Result: A Weekly schedule for Friday is sent with the day Friday.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-FREQ-06-WEEKLY-SCHEDULE-SENDS-THE-CHOSEN-DAY.spec.ts`
- Notes: No manual case (extra (live-UI review)).

### TC-BR-FREQ-07-MONTHLY-SCHEDULE-SENDS-THE-CHOSEN-MONTH-AND-DAY — A Monthly schedule for 15 March is sent with that month and day
- Priority: Medium
- Type: Positive
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: See the script
- Steps:
  1. Choose Monthly, March and day 15
  2. Schedule
  3. Check the request carries March and 15
- Expected Result: A Monthly schedule for 15 March is sent with that month and day.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-FREQ-07-MONTHLY-SCHEDULE-SENDS-THE-CHOSEN-MONTH-AND-DAY.spec.ts`
- Notes: No manual case (extra (live-UI review)).

### TC-BR-FREQ-08-AN-IMPOSSIBLE-MONTHLY-DATE-IS-REFUSED — A Monthly schedule for 31 February (a date that never comes) is refused or corrected, not silently saved
- Priority: High
- Type: Negative
- Preconditions: Buyer logged in (MILTON BUYERS DUBAI); Reports page open; a saved report created for this test (it is deleted afterwards).
- Test Data: See the script
- Steps:
  1. Choose Monthly, February and day 31
  2. Schedule
  3. Check whether it is refused or corrected
- Expected Result: A Monthly schedule for 31 February (a date that never comes) is refused or corrected, not silently saved.
- Automation script path: `source/web/chrome/specs/Buyer Report Page/BR-FREQ-08-AN-IMPOSSIBLE-MONTHLY-DATE-IS-REFUSED.spec.ts`
- Notes: No manual case (extra (live-UI review)). Checks only the request that is sent; a schedule for 31 February would never run. Known defect: the script asserts the correct behaviour and fails until it is fixed.

## Traceability: the 74 manual cases

| Manual case | Description (short) | Scenario script | Latest result |
|---|---|---|---|
| TC_SAVEDLIST_01 | Saved Reports tab displays all previously saved report configurations | BR-LIST-01-SAVED-REPORTS-TAB-LISTS-ALL-SAVED-REPORTS | Passes |
| TC_SAVEDLIST_02 | Each report card displays all required information | BR-LIST-02-REPORT-CARD-SHOWS-NAME-CHECKBOX-ACTIONS-AND-DATA | Passes |
| TC_SAVEDLIST_03 | Report card accurately represents the saved report's actual configuration | BR-LIST-03-REPORT-CARD-MATCHES-THE-SAVED-CONFIGURATION | Fails (known defect) |
| TC_SAVEDLIST_04 | Saved Reports tab displays an appropriate empty state when no reports are saved | BR-LIST-04-EMPTY-SAVED-REPORTS-SHOWS-EMPTY-STATE | Passes |
| TC_SAVEDLIST_05 | Saved Reports list supports a large number of saved reports without performance issues | BR-LIST-05-MANY-SAVED-REPORTS-LOAD-WITHOUT-PERFORMANCE-ISSUES | Passes |
| TC_SAVEDLIST_06 | Selection checkbox on each card correctly toggles selection state | BR-LIST-06-CARD-CHECKBOX-TOGGLES-SELECTION | Passes |
| TC_ACTION_01 | Delete Report removes the report after confirmation | BR-ACT-01-DELETE-REPORT-REMOVES-IT-AFTER-CONFIRMATION | Passes |
| TC_ACTION_02 | Delete Report is cancelable via the confirmation prompt | BR-ACT-02-DELETE-CAN-BE-CANCELLED | Passes |
| TC_ACTION_03 | Deleting a report that has an active schedule stops all future scheduled executions | BR-ACT-03-DELETING-A-SCHEDULED-REPORT-REMOVES-IT-AND-ITS-SCHEDULE, BR-MAIL-08-DELETING-THE-REPORT-STOPS-ITS-MAIL | Passes, Not executed |
| TC_ACTION_04 | Expand/Collapse toggles the report preview correctly | BR-ACT-04-EXPAND-AND-COLLAPSE-SHOW-AND-HIDE-THE-PREVIEW | Passes |
| TC_ACTION_05 | Report Preview accurately displays the saved report's data | BR-ACT-05-PREVIEW-SHOWS-THE-SAME-DATA-AS-THE-INVOICE-MASTER | Passes |
| TC_ACTION_06 | Report Preview displays an appropriate message when the underlying data is empty | BR-ACT-06-PREVIEW-OF-A-REPORT-WITHOUT-DATA-SAYS-SO | Passes |
| TC_ACTION_07 | Multiple report cards can be expanded/collapsed independently | BR-ACT-07-SEVERAL-CARDS-CAN-BE-OPEN-AT-THE-SAME-TIME | Fails (known defect) |
| TC_BULK_01 | Multiple reports can be selected for a bulk action | BR-BULK-01-SEVERAL-REPORTS-CAN-BE-SELECTED-AND-BULK-ACTION-BECOMES-AVAILABLE | Passes |
| TC_BULK_02 | Applying a bulk action executes the operation only on selected reports | BR-BULK-02-BULK-ACTION-TOUCHES-ONLY-THE-SELECTED-REPORTS | Passes |
| TC_BULK_03 | Bulk Action option is not available/is disabled when no reports are selected | BR-BULK-03-BULK-ACTION-IS-DISABLED-WITHOUT-A-SELECTION | Passes |
| TC_BULK_04 | Bulk action on a large number of selected reports completes without errors | BR-BULK-04-BULK-ACTION-ON-MANY-SELECTED-REPORTS-WORKS | Passes |
| TC_BULK_05 | Bulk action requires confirmation before executing a destructive operation (e.g., bulk del | BR-BULK-05-BULK-DELETE-ASKS-FOR-CONFIRMATION-AND-CAN-BE-CANCELLED | Passes |
| TC_SELECTALL_01 | Select All checkbox selects every report card on the current page | BR-SELALL-01-SELECT-ALL-SELECTS-EVERY-CARD-OF-ITS-PANEL | Passes |
| TC_SELECTALL_02 | Deselecting Select All deselects every report card | BR-SELALL-02-DESELECTING-SELECT-ALL-CLEARS-EVERY-CARD | Passes |
| TC_SELECTALL_03 | Select All only affects reports on the current page, not other pages (if paginated) | BR-SELALL-03-SELECT-ALL-STAYS-INSIDE-ITS-OWN-PANEL | Passes |
| TC_SELECTALL_04 | Manually deselecting one card after Select All updates the Select All checkbox state corre | BR-SELALL-04-UNTICKING-ONE-CARD-UPDATES-SELECT-ALL | Fails (known defect) |
| TC_SCHEDPOPUP_01 | Clicking the Schedule icon on a selected saved report opens the Create Schedule Report pop | BR-POP-01-SCHEDULE-ICON-OPENS-THE-CREATE-SCHEDULE-REPORT-POPUP | Passes |
| TC_SCHEDPOPUP_02 | Schedule icon cannot be used without first selecting a saved report | BR-POP-02-SCHEDULE-IS-OFFERED-ONLY-ON-A-SAVED-REPORT-CARD | Passes |
| TC_SCHEDPOPUP_03 | Only saved reports can be scheduled (not unsaved/draft report configurations) | BR-POP-03-AN-UNSAVED-REPORT-HAS-NO-SCHEDULE-OPTION | Passes |
| TC_SCHEDPOPUP_04 | Popup fields and labels are clearly presented and correctly aligned | BR-POP-04-POPUP-LABELS-ARE-CLEAR-AND-ALIGNED | Passes |
| TC_SCHEDPOPUP_05 | Popup can be reopened cleanly after being closed without saving | BR-POP-05-POPUP-REOPENS-CLEAN-AFTER-CANCEL | Passes |
| TC_SCHED_FREQ_01 | Select a valid option for 'Report Frequency' | BR-FREQ-01-EACH-REPORT-FREQUENCY-CAN-BE-SCHEDULED | Passes |
| TC_SCHED_FREQ_02 | Only one option can be selected for 'Report Frequency' at a time | BR-FREQ-02-ONLY-ONE-FREQUENCY-IS-SELECTED-AT-A-TIME | Passes |
| TC_SCHED_FREQ_03 | Leave 'Report Frequency' unselected and attempt to schedule | BR-FREQ-03-A-FREQUENCY-IS-ALWAYS-SELECTED | Passes |
| TC_SCHED_FREQ_04 | All documented options for 'Report Frequency' are available and correctly labeled | BR-FREQ-04-ALL-THREE-FREQUENCY-OPTIONS-ARE-LISTED | Passes |
| TC_SCHED_TIME_01 | Select a valid Schedule Time | BR-TIME-01-A-VALID-SCHEDULE-TIME-IS-ACCEPTED | Passes |
| TC_SCHED_TIME_02 | Leave Schedule Time unset and attempt to schedule | BR-TIME-02-AN-UNSET-SCHEDULE-TIME-IS-REFUSED | Fails (known defect) |
| TC_SCHED_TIME_03 | Time picker only allows valid time selections | BR-TIME-03-THE-TIME-BOX-ONLY-OFFERS-VALID-TIMES | Passes |
| TC_SCHED_TIME_04 | Schedule Time correctly accounts for timezone (if applicable) | BR-TIME-04-SCHEDULE-TIME-STATES-ITS-TIMEZONE | Fails (known defect) |
| TC_SCHED_NAME_01 | Enter a valid value in 'Report Name' | BR-NAME-01-A-VALID-REPORT-NAME-IS-ACCEPTED | Passes |
| TC_SCHED_NAME_02 | Leave 'Report Name' empty and attempt to schedule | BR-NAME-02-AN-EMPTY-REPORT-NAME-IS-REFUSED | Passes |
| TC_SCHED_NAME_03 | Enter value exceeding maximum length in 'Report Name' | BR-NAME-03-A-VERY-LONG-REPORT-NAME-IS-LIMITED | Fails (known defect) |
| TC_SCHED_NAME_04 | Enter script/SQL injection payload in 'Report Name' | BR-NAME-04-SCRIPT-IN-THE-REPORT-NAME-IS-NOT-STORED-OR-RUN | Fails (known defect) |
| TC_SCHED_NAME_05 | Enter leading/trailing whitespace in 'Report Name' | BR-NAME-05-SPACES-AROUND-THE-REPORT-NAME-ARE-TRIMMED | Fails (known defect) |
| TC_SCHED_NAME_06 | Report Name' is correctly displayed in the scheduled reports list after creation | BR-NAME-06-THE-REPORT-NAME-SHOWS-IN-THE-SCHEDULED-LIST | Fails (known defect) |
| TC_SCHED_MSG_01 | Enter an optional Message and verify it is included in the scheduled email | BR-MSG-01-THE-MESSAGE-IS-SENT-WITH-THE-SCHEDULE | Passes |
| TC_SCHED_MSG_02 | Leave Message empty and confirm scheduling still succeeds (field is optional) | BR-MSG-02-THE-MESSAGE-IS-OPTIONAL | Passes |
| TC_SCHED_MSG_03 | Message field enforces a maximum length and sanitizes injection attempts | BR-MSG-03-A-LONG-OR-SCRIPT-MESSAGE-IS-LIMITED-AND-CLEANED | Fails (known defect) |
| TC_SCHED_FORMAT_01 | Select a valid option for 'Attachment Format' | BR-FMT-01-EACH-ATTACHMENT-FORMAT-CAN-BE-SCHEDULED | Passes |
| TC_SCHED_FORMAT_02 | Only one option can be selected for 'Attachment Format' at a time | BR-FMT-02-ONLY-ONE-ATTACHMENT-FORMAT-IS-SELECTED-AT-A-TIME | Passes |
| TC_SCHED_FORMAT_03 | Leave 'Attachment Format' unselected and attempt to schedule | BR-FMT-03-AN-ATTACHMENT-FORMAT-IS-ALWAYS-SELECTED | Passes |
| TC_SCHED_FORMAT_04 | All documented options for 'Attachment Format' are available and correctly labeled | BR-FMT-04-ALL-THREE-ATTACHMENT-FORMATS-ARE-LISTED | Passes |
| TC_SCHED_FORMAT_EXT01 | Selecting PDF format generates a correctly formatted .pdf attachment | BR-FMTEXT-01-PDF-ATTACHMENT-IS-A-REAL-.PDF-FILE | Not executed |
| TC_SCHED_FORMAT_EXT02 | Selecting Excel format generates a correctly formatted .xlsx attachment | BR-FMTEXT-02-XLSX-ATTACHMENT-IS-A-REAL-.XLSX-FILE | Not executed |
| TC_SCHED_FORMAT_EXT03 | Selecting CSV format generates a correctly formatted .csv attachment | BR-FMTEXT-03-CSV-ATTACHMENT-IS-A-REAL-.CSV-FILE | Not executed |
| TC_SCHEDBTN_01 | Schedule Report button succeeds when all mandatory fields are valid | BR-BTN-01-SCHEDULE-REPORT-SUCCEEDS-WITH-VALID-DATA | Passes |
| TC_SCHEDBTN_02 | Schedule Report button is blocked when any mandatory field is incomplete | BR-BTN-02-SCHEDULE-REPORT-IS-BLOCKED-WHEN-A-MANDATORY-FIELD-IS-EMPTY | Passes |
| TC_SCHEDBTN_03 | Cancel button closes the popup without creating a schedule | BR-BTN-03-CANCEL-CLOSES-THE-POPUP-WITHOUT-SCHEDULING | Passes |
| TC_SCHEDBTN_04 | Double-clicking Schedule Report does not create duplicate schedules | BR-BTN-04-DOUBLE-CLICK-ON-SCHEDULE-REPORT-CREATES-ONE-SCHEDULE | Passes |
| TC_SCHEDBTN_05 | Network interruption during Schedule Report submission does not create a corrupted schedul | BR-BTN-05-A-DROPPED-CONNECTION-LEAVES-NO-HALF-SCHEDULE-AND-RETRY-WORKS | Passes |
| TC_SCHEDBTN_06 | Success confirmation message is clear and accurate | BR-BTN-06-SUCCESS-MESSAGE-IS-CLEAR | Passes |
| TC_EMAIL_01 | Scheduled report email is generated and delivered at the configured time | BR-MAIL-01-SCHEDULED-REPORT-MAIL-ARRIVES-AT-THE-CONFIGURED-TIME | Not executed |
| TC_EMAIL_02 | Generated email contains all required elements | BR-MAIL-02-MAIL-CONTAINS-NAME-DATE-MESSAGE-AND-ATTACHMENT | Not executed |
| TC_EMAIL_03 | Email is delivered only to the configured recipient email address | BR-MAIL-03-MAIL-GOES-ONLY-TO-THE-BUYER-INBOX | Not executed |
| TC_EMAIL_04 | Email is not sent if the Message field was left empty | BR-MAIL-04-MAIL-WITHOUT-A-MESSAGE-IS-STILL-SENT-AND-CLEAN | Not executed |
| TC_EMAIL_05 | Recurring schedule (Daily/Weekly/Monthly) continues to execute at each correct interval | BR-MAIL-05-DAILY-SCHEDULE-KEEPS-SENDING-EVERY-DAY | Not executed |
| TC_EMAIL_06 | Editing a schedule updates future executions without affecting past ones | BR-MAIL-06-EDITING-A-SCHEDULE-CHANGES-FUTURE-MAILS | Not executed |
| TC_EMAIL_07 | Report generation failure does not silently skip without any indication | BR-MAIL-07-A-FAILED-REPORT-GENERATION-IS-NOT-SILENT | Not executed |
| TC_BR_01 | Only saved reports can be scheduled | BR-RULE-01-ONLY-SAVED-REPORTS-CAN-BE-SCHEDULED | Passes |
| TC_BR_02 | A schedule cannot be created without selecting a report | BR-RULE-02-A-SCHEDULE-CANNOT-BE-STARTED-WITHOUT-A-REPORT | Passes |
| TC_BR_03 | All 4 mandatory scheduling fields (Frequency, Time, Name, Attachment Format) are individua | BR-RULE-03-EVERY-MANDATORY-SCHEDULE-FIELD-IS-ENFORCED | Fails (known defect) |
| TC_BR_04 | Reports are generated only at the exact configured schedule time | BR-RULE-04-REPORT-IS-NOT-GENERATED-BEFORE-THE-CONFIGURED-TIME | Not executed |
| TC_BR_05 | Reports are delivered strictly in the selected attachment format, not a default/fallback f | BR-RULE-05-EACH-MAIL-HAS-EXACTLY-THE-CHOSEN-FORMAT | Not executed |
| TC_BR_06 | Scheduled report continues executing indefinitely until modified or deleted | BR-RULE-06-SCHEDULE-KEEPS-RUNNING-UNTIL-CHANGED-OR-DELETED | Not executed |
| TC_E2E_01 | Complete end-to-end schedule creation flow succeeds | BR-E2E-01-FULL-FLOW-DASHBOARD-TO-MAIL | Not executed |
| TC_E2E_02 | Newly created schedule appears correctly in the scheduled/saved reports view | BR-E2E-02-NEW-SCHEDULE-APPEARS-IN-THE-SCHEDULED-PANEL | Passes |
| TC_E2E_03 | Editing an existing schedule updates its configuration correctly end-to-end | BR-E2E-03-AN-EXISTING-SCHEDULE-CAN-BE-EDITED | Not executed |
| TC_E2E_04 | Deleting a saved report with an active schedule is handled per business rules end-to-end | BR-E2E-04-DELETING-A-SCHEDULED-REPORT-IS-HANDLED-END-TO-END, BR-MAIL-08-DELETING-THE-REPORT-STOPS-ITS-MAIL | Passes, Not executed |
