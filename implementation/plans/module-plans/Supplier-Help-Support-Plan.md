# Supplier Help and Support Page — Module Plan

Reusable decisions and standing checks for this module. Read before any session on it (RULES.md §5).

- Module folder: `source/web/chrome/specs/Supplier Help and Support Page/` (one script per scenario ID, shared helper in `_support/help.ts`, defects written up in `Know Issues/`)
- Run: `npm run test -- --product=chrome --module="Supplier Help and Support Page"` (the CLI quotes the name; the folder name has spaces on purpose, as requested)
- Criticality: **Standard**. Scope: Help > FAQ, Terms & Conditions, Support > Raise Query, Support > Query Status. Flow: Sign In > OTP > entity > Dashboard > Help
- Reference only (not the scenario list): tab "Supplier Help and Support Page" of the manual suite (54 cases). Buyer tab "Buyer Help and Support Page" is the same page for the Buyer portal and is not covered here.
- Scenario IDs: `SHS-<AREA>-<WHAT-IS-CHECKED>` (areas FAQ, TNC, SUPPORT, RQ, QS, E2E, NAV, SESSION, ENTITY). **72 scenarios: 37 Positive, 21 Negative, 14 Edge.** One script per manual case (all 54 mapped, see the traceability table in `testcases/Supplier-Help-Support-TestCases.md`) plus 18 extra scenarios. 8 are `@known-defect`; 3 are blocked placeholders (`test.fixme`).
- Locators: `locator-maps/Supplier-Help-Support-Elements.md`. Test cases: `testcases/Supplier-Help-Support-TestCases.md`, `...-UserScenarios.md`.

## Standing decisions

1. **UAT only.** Account from `.env`: `SUPPLIER_EMAIL`, `SUPPLIER_PASSWORD`; OTP is the UAT default `DEFAULT_OTP=000000` (no mail reading needed). Entity: "PRODUBAI AIRLINES - Dubai" (override with `HELP_ENTITY`).
2. **One login per run, reused.** UAT answers HTTP 429 ("Too many requests. Please try again in N seconds", about 10 minutes) after roughly 8 logins in a few minutes. `_support/help.ts` logs in once, caches the session in `executions/<runId>/auth-supplier-help.json` and logs in again only when it is older than 8 minutes (the access token dies after about 10-15 minutes).
3. **One active session per user.** A second login ends the first. Scenarios that log in themselves (SHS-NAV-SIGNIN-TO-HELP-FLOW saves its session as the new cache; SHS-SESSION-LOGOUT-THEN-BACK clears the cache) must not leave the shared session invalid. Never add a scenario that logs in without doing one of those two.
4. **The upload scan is rate-limited too** ("Too many requests. Please try again in N seconds." under the file field). `attach()` waits that long and retries; never write raw `setInputFiles` in a spec.
5. **Tickets cannot be deleted.** Five scenarios raise a real ticket each (SHS-RQ-VALID-FORM-RAISES-TICKET, SHS-RQ-FORM-RESETS-AFTER-SUBMIT, SHS-E2E-RAISE-TICKET-FULL-FLOW, SHS-E2E-RAISE-THEN-VERIFY-IN-QUERY-STATUS, SHS-RQ-DOUBLE-CLICK-SEND). Scenarios that only need a ticket (status, date, remarks, confirmation format, download) call `ensureTicket()`, which reuses a ticket raised earlier in the same run and raises one only if none exists. Failure-path scenarios abort or replace the ticket call so nothing is created. Created ticket IDs are attached to the report as `ticket` annotations. Do not add more ticket-creating scenarios without need.
6. **Test data is built in memory.** Upload files come from `files.*` in the helper; the EICAR string is assembled at run time and is never written to disk by the suite.
7. **`attach()` is the only way to upload.** It waits for the scan response, then for a result (file name or error line), and waits out the scan rate limit. An earlier version checked too early and let SHS-RQ-UPLOAD-CORRUPT-FILE-REJECTED pass falsely while the scan was rate-limited. Never assert "nothing attached" without first confirming the scan really ran.
7b. **Login waits out a lockout.** `login()` waits the "try again in N seconds" time and retries (twice at most). A full run needs several logins (start, 8-minute refreshes, the sign-in and logout scenarios): do not run the module twice within a few minutes.
8. **Known defects are tagged `@known-defect`** and expected to fail until fixed (reported separately by the triage report). When one is fixed, remove the tag and the "(known defect)" note in the catalog.

## Live behaviour that differs from the manual suite (confirmed 2026-10-09)

| Manual suite says | Live UAT does | Scenario |
|---|---|---|
| One Query Type dropdown with 11 options | Business / Technical pills, each with its own dropdown (7 and 4 options) | SHS-RQ-QUERY-TYPE-OPTIONS |
| Attachment optional (TC_UPLOAD_03) | Attachment mandatory ("Attachment is required."); Send disabled for a chosen type until a file is attached. **Owner decision 2026-10-13: mandatory is correct; the manual case was corrected in the Excel sheet** | SHS-RQ-ATTACHMENT-REQUIRED |
| Status OPEN | Status ACTIVE | SHS-RQ-VALID-SUBMIT-BUSINESS-QUERY |
| Support opens on Raise Query | Support opens on Query Status | SHS-SUPPORT-TABS-AND-DEFAULT-VIEW |
| Action icon is View | Action icon is Download (every ticket downloads `invoice.pdf`) | SHS-QS-DOWNLOAD-ACTION, SHS-QS-DOWNLOAD-FILENAME-MATCHES-ATTACHMENT |
| Accordion single/multi-open unconfirmed | Single-open | SHS-FAQ-ACCORDION-SINGLE-OPEN |
| Tickets are per entity (TC_QSTATUS_02) | Tickets are per signed-in user ("raised-by/me"); the Dubai SUPPLIER and Dubai BPSP SUPPLIER entities list the same tickets | SHS-ENTITY-SWITCH-KEEPS-HELP-WORKING |
| Allowed formats PDF/JPG/JPEG/PNG/DOC/DOCX (field hint) | Message says "Accepted formats: JPG, PDF, PNG"; DOCX is rejected | SHS-RQ-UPLOAD-DOC-DOCX-HINT-MISMATCH |
| Max 1 MB | Message "File must be less than 1 MB." (owner decision: the limit is less than 1 MB); exactly 1 MB is accepted | SHS-RQ-UPLOAD-SIZE-BOUNDARY, SHS-RQ-UPLOAD-EXACTLY-1MB-REJECTED |
| Query Type is a required field (TC_QTYPE_02) | A type is always preselected, so it cannot be empty | SHS-RQ-QUERY-TYPE-ALWAYS-SELECTED |

## Known defects (expected to fail)

Full write-ups with steps and screenshots: `specs/Supplier Help and Support Page/Know Issues/` (README.md is the index).

- KI-001 SHS-TNC-NO-PLACEHOLDER-TEXT: Terms & Conditions and Privacy Policy are Lorem Ipsum.
- KI-002 SHS-FAQ-COLLAPSE-OPEN-QUESTION: clicking an open FAQ question does not collapse it.
- KI-003 SHS-QS-QUERY-TYPE-COLUMN-SHOWS-TYPE: the Query Type column shows N/A on every ticket.
- KI-004 SHS-QS-DOWNLOAD-FILENAME-MATCHES-ATTACHMENT: every ticket downloads `invoice.pdf`.
- KI-005 SHS-RQ-UPLOAD-DOC-DOCX-HINT-MISMATCH: hint lists DOC/DOCX, validation rejects DOCX.
- KI-006 SHS-RQ-UPLOAD-EXACTLY-1MB-REJECTED: exactly 1 MB is accepted.
- KI-007 SHS-RQ-UPLOAD-CORRUPT-FILE-REJECTED: a 6-byte non-PDF named .pdf is accepted (the scan only checks for malware).
- KI-008 SHS-RQ-QUERY-LEADING-TRAILING-SPACES-TRIMMED: the Subject is trimmed, the query is sent padded (server side unconfirmed).

## Decisions

- **Answered 2026-10-09:** the upload limit is "less than 1 MB" (so exactly 1 MB must be rejected); one script per manual case; known defects live in the "Know Issues" folder; no commit for now; no Buyer Help tab.
- **Answered 2026-10-13:** the attachment is mandatory (file upload is not optional). Manual case TC_UPLOAD_03 was corrected in the Excel manual suite on 2026-10-13 (with TC_RQFLOW_04, TC_E2E_03, TC_E2E_05 now including an attachment); SHS-RQ-ATTACHMENT-REQUIRED is correct as written.
- **Answered 2026-10-13:** a FAQ that cannot be closed is an issue (KI-002); keep its test case failing.
- **Owner decisions on process (2026-10-13):** do NOT raise the defects with the dev team yet; they stay captured in `Know Issues/` and will be raised once all modules are finished. Do NOT commit until four other modules are also complete; the commit will be planned then.
- **Nothing is open for this module** except the three blocked placeholders (they need test data or a second user).

## Not automated

Blocked placeholders (`test.fixme`): empty FAQ list (needs back-end change), ticket isolation between two different users (needs a second supplier user), a user with no tickets (needs a user that never raised one).
Not attempted: production Terms text, ticket sequence under load, support-side ticket updates (back office), the 30-minute inactivity timeout (see `UA-LOGIN-SESSION-TIMEOUT`; here a session ending mid-use is simulated). Unapproved entity (KUWAIT, "Not Approved") opens Onboarding, not Help: out of scope here.

## Open items

- Full-run time is about 12 minutes (many uploads wait out the scan rate limit). Running the module twice within a few minutes may hit the login limit.
- AI diagnosis/halt-recovery hook is still not built project-wide; failures were diagnosed by hand this session (see ai_utilization_log.md).

## De-duplication (2026-10-09)

Each check lives in exactly one scenario. Rule for new scripts: before asserting something, grep the other scripts for it; if another scenario owns it (listed below), reference it in a comment instead of repeating it.
- Removed: SHS-FAQ-STATE-ON-TAB-SWITCH-AND-REFRESH (refresh landing on FAQ is covered by SHS-NAV-REFRESH-AND-BACK-ON-HELP).
- Renamed and trimmed: SHS-QS-TICKET-NUMBERS-AND-DATES is now SHS-QS-DATES-AND-STATUSES-VALID (number uniqueness belongs to SHS-QS-TICKET-NUMBERS-UNIQUE-AND-INCREASING).
- Trimmed: SHS-TNC-SECTIONS-READ-ONLY (scrolling is SHS-TNC-LONG-TEXT-SCROLLS-WITHOUT-LAYOUT-BREAK), SHS-RQ-TYPE-AUTOFILLS-SUBJECT (counter, editing and single active type have their own scenarios),
  SHS-RQ-VALID-FORM-RAISES-TICKET (exact confirmation text is SHS-RQ-CONFIRMATION-MESSAGE-FORMAT), SHS-RQ-NEW-TICKET-APPEARS-IN-QUERY-STATUS (status and date are SHS-QS-NEW-TICKET-ACTIVE-WITH-TODAYS-DATE),
  SHS-RQ-UPLOAD-ACCEPTED-FORMATS (scanning state is SHS-RQ-UPLOAD-CLEAN-FILE-SCAN-THEN-ATTACH).
- Kept on purpose although similar (they trace to different manual cases): SHS-RQ-SUBJECT-INJECTION-SAFE and SHS-RQ-QUERY-INJECTION-SAFE; the E2E scenarios that start from the Dashboard; SHS-RQ-UPLOAD-CLEAN-FILE-SCAN-THEN-ATTACH and SHS-RQ-UPLOAD-ALWAYS-SHOWS-SCANNING-STATE.
