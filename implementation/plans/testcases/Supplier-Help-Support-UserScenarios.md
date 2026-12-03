# Supplier Help and Support Page — End-to-End User Scenarios

Plain-language journeys for a reviewer who has no scripts open. Each approach names the automated scenarios that cover it (IDs in `Supplier-Help-Support-TestCases.md`).
Everything starts the same way: the Supplier signs in with email and password, types the one-time code, picks their business entity, confirms the change, lands on the Dashboard and opens **Help** in the left menu.

## Approach 1 — "I just need an answer" (FAQ)
The supplier opens Help and sees three common questions. They tap "How do I submit an invoice?" and the answer opens. They tap "How do I track my settlement?" — the first answer closes and the new one opens, because only one answer shows at a time. If they tap the open question again it should fold away, but today it stays open (the only way to close an answer is to open another question). If they refresh the page, everything is folded again.
Covered by: SHS-FAQ-TAB-SHOWS-ACCORDION-LIST, SHS-FAQ-EXPAND-SHOWS-CORRECT-ANSWER, SHS-FAQ-ALL-THREE-QA-PAIRS-DISPLAY, SHS-FAQ-ACCORDION-SINGLE-OPEN, SHS-FAQ-OTHER-QUESTIONS-STAY-VISIBLE, SHS-E2E-FIND-ANSWER-VIA-FAQ, SHS-FAQ-COLLAPSE-OPEN-QUESTION (known defect), SHS-FAQ-EMPTY-STATE-MESSAGE (blocked).

## Approach 2 — "What are the rules?" (Terms & Conditions)
The supplier opens Terms & Conditions and scrolls through the Terms and the Privacy Policy. It is plain reading text: nothing to click, nothing breaks while scrolling. Today both sections are still the dummy "Lorem Ipsum" text, which must be replaced with the real legal wording before release.
Covered by: SHS-TNC-SHOWS-TERMS-SECTION, SHS-TNC-SHOWS-PRIVACY-POLICY-SECTION, SHS-TNC-SECTIONS-READ-ONLY, SHS-TNC-LONG-TEXT-SCROLLS-WITHOUT-LAYOUT-BREAK, SHS-E2E-REVIEW-LEGAL-TERMS, SHS-TNC-NO-PLACEHOLDER-TEXT (known defect).

## Approach 3 — "I have a problem, raise a ticket" (the happy path)
The supplier opens Support. It shows their earlier tickets (Query Status). They switch to Raise Query, keep "Business Query", choose "Invoice Related Queries" — the subject fills itself in — and describe the problem in their own words. They attach a PDF; the page checks it for viruses and shows the file name. They press Send Request. A confirmation names the new ticket number and their business, and the form clears. Back in Query Status the new ticket is at the bottom as ACTIVE with today's date.
A technical issue works the same way under "Technical Query" (for example "Application Issue" with a screenshot), and the ticket number starts with TEC instead of BUS.
Covered by: SHS-SUPPORT-TABS-AND-DEFAULT-VIEW, SHS-RQ-QUERY-TYPE-OPTIONS, SHS-RQ-ONLY-ONE-QUERY-TYPE-ACTIVE, SHS-RQ-TYPE-AUTOFILLS-SUBJECT, SHS-RQ-AUTOFILLED-SUBJECT-STAYS-EDITABLE, SHS-RQ-VALID-FORM-RAISES-TICKET, SHS-RQ-NEW-TICKET-APPEARS-IN-QUERY-STATUS, SHS-RQ-FORM-RESETS-AFTER-SUBMIT, SHS-RQ-CONFIRMATION-MESSAGE-FORMAT, SHS-RQ-UPLOAD-CLEAN-FILE-SCAN-THEN-ATTACH, SHS-RQ-UPLOAD-ACCEPTED-FORMATS, SHS-E2E-RAISE-TICKET-FULL-FLOW, SHS-E2E-RAISE-THEN-VERIFY-IN-QUERY-STATUS.

## Approach 4 — "I forgot something" (validation)
The supplier tries to send with the subject blank: the page says "Subject is required." and Send stays greyed out. They clear the message instead: "Message is required." They fill both but forget the file: "Attachment is required." They type spaces only: the page does not let it through. They type a 51st character in the subject: it simply stops at 50, and the counters (0/50, 0/250) always show the truth.
Covered by: SHS-RQ-QUERY-TYPE-ALWAYS-SELECTED, SHS-RQ-SUBJECT-MANDATORY, SHS-RQ-QUERY-MANDATORY, SHS-RQ-ATTACHMENT-REQUIRED, SHS-RQ-WHITESPACE-ONLY-INPUT, SHS-RQ-QUERY-LEADING-TRAILING-SPACES-TRIMMED (known defect), SHS-RQ-SUBJECT-COUNTER-LIVE, SHS-RQ-QUERY-COUNTER-LIVE, SHS-RQ-BOTH-COUNTERS-INDEPENDENT-LIVE, SHS-RQ-SUBJECT-50-CHARACTER-LIMIT, SHS-RQ-QUERY-250-CHARACTER-LIMIT.

## Approach 5 — "I attached the wrong file" (uploads)
The supplier tries a program file or a text file: the page says the type is not supported and keeps the field empty. They try a file that is too big (over 1 MB): "File must be less than 1 MB." They try an empty file: "Please select a file to upload." They try a virus-test file: the page refuses it as unsafe. They attach a PDF, change their mind, press the red x, attach a picture instead, and only the picture is kept.
Three things look wrong today: the hint promises Word files (DOC, DOCX) but they are refused, a file of exactly 1 MB is accepted although the limit is "less than 1 MB", and a damaged file named .pdf is accepted.
Covered by: SHS-RQ-UPLOAD-REJECTED-FORMATS, SHS-RQ-UPLOAD-SIZE-BOUNDARY, SHS-RQ-UPLOAD-EMPTY-FILE, SHS-RQ-UPLOAD-MALWARE-EICAR-REJECTED, SHS-RQ-UPLOAD-ALWAYS-SHOWS-SCANNING-STATE, SHS-RQ-UPLOAD-REMOVE-ATTACHED-FILE, SHS-RQ-UPLOAD-REPLACE-ATTACHED-FILE, SHS-RQ-UPLOAD-DOC-DOCX-HINT-MISMATCH (known defect), SHS-RQ-UPLOAD-EXACTLY-1MB-REJECTED (known defect), SHS-RQ-UPLOAD-CORRUPT-FILE-REJECTED (known defect).

## Approach 6 — "Things went wrong while sending" (recovery)
The supplier presses Send twice quickly: only one ticket is created. The connection drops while sending, or the server answers with an error: they must not see a false "success", what they typed must still be there to retry, and they should get a clear message rather than technical text. They type unusual characters (script tags, quotes, Arabic, emoji): nothing runs, nothing breaks. They refresh or hop between tabs half-way through: the form stays consistent.
Covered by: SHS-RQ-DOUBLE-CLICK-SEND, SHS-RQ-NETWORK-FAILURE-ON-SEND, SHS-RQ-SERVER-ERROR-ON-SEND, SHS-RQ-SUBJECT-INJECTION-SAFE, SHS-RQ-QUERY-INJECTION-SAFE, SHS-RQ-REFRESH-AND-TAB-SWITCH-STATE.

## Approach 7 — "Where is my ticket?" (Query Status)
The supplier checks the list of their tickets: number, type, subject, date, status, remarks, expected resolution date and a download icon. Numbers are unique, dates are real and not in the future. They download a ticket's file. Two things look wrong today: the Query Type column says N/A for every ticket, and every download is called "invoice.pdf" whatever was attached.
Covered by: SHS-QS-GRID-COLUMNS-AND-ROWS, SHS-QS-NEW-TICKET-ACTIVE-WITH-TODAYS-DATE, SHS-QS-REMARKS-AND-EXPECTED-DATE-DEFAULT, SHS-QS-DATES-AND-STATUSES-VALID, SHS-QS-TICKET-NUMBERS-UNIQUE-AND-INCREASING, SHS-QS-DOWNLOAD-ACTION, SHS-E2E-CHECK-TICKET-STATUS, SHS-QS-QUERY-TYPE-COLUMN-SHOWS-TYPE (known defect), SHS-QS-DOWNLOAD-FILENAME-MATCHES-ATTACHMENT (known defect).

## Approach 8 — "Nothing else broke" (regression)
After the supplier has used Help, every other menu — Buyers, Invoice, Reports, Admin, Entity, Dashboard — still opens, and Help opens again. Refreshing or pressing the browser's Back button keeps them signed in on the right page. Switching to the second entity (the BPSP supplier) still lets them use Help, and the same tickets are listed because tickets belong to the person, not the entity. The full sign-in journey (email and password, code, entity, Dashboard, Help) is checked from scratch.
Covered by: SHS-NAV-SIGNIN-TO-HELP-FLOW, SHS-NAV-OTHER-MENUS-UNAFFECTED, SHS-NAV-REFRESH-AND-BACK-ON-HELP, SHS-ENTITY-SWITCH-KEEPS-HELP-WORKING.

## Approach 9 — "Someone else, or my session ended" (access)
Someone who is not signed in types the Help address: they are sent to Sign In and see nothing from Help. A signed-in supplier whose session expires while Help is open is sent to Sign In on the next click. After Log out, pressing Back does not bring Help back.
Covered by: SHS-SESSION-ROUTE-GUARD-SIGNED-OUT, SHS-SESSION-EXPIRED-MID-SESSION, SHS-SESSION-LOGOUT-THEN-BACK.

## Blocked (script exists as a placeholder, not run)
- **SHS-FAQ-EMPTY-STATE-MESSAGE (manual TC_FAQ_07):** needs the FAQ content removed in the back end.
- **SHS-QS-OTHER-ENTITY-TICKETS-NOT-VISIBLE (manual TC_QSTATUS_02):** needs a second supplier user; tickets belong to the user, so the two entities of one user show the same tickets (SHS-ENTITY-SWITCH-KEEPS-HELP-WORKING records that).
- **SHS-QS-EMPTY-STATE-NO-TICKETS (manual TC_QSTATUS_06):** needs a supplier user who has never raised a ticket.

## Not automated (and why)
- **Terms text in production (manual TC_TNC_04 wording):** automated against UAT as a placeholder check only.
- **Support-side actions** (a ticket changing from ACTIVE, remarks, expected resolution date) happen in the back office, outside this page.
- **30-minute inactivity timeout:** covered by user-access (`UA-LOGIN-SESSION-TIMEOUT`, tagged slow); here a session ending mid-use is simulated instead.
