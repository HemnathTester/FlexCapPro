# Buyer Report Page — Module Plan

Reusable decisions and standing checks for this module. Read before any session on it (RULES.md §5).

- Module folder: `source/web/chrome/specs/Buyer Report Page/` (one script per scenario ID, shared helper in `_support/report.ts`, defects written up in `Know Issues/`, scripts that cannot run in `Not Executed/`)
- Run: `npm run test -- --product=chrome --module="Buyer Report Page"` (the folder name has spaces on purpose). Fast run: `WORKERS=4`, leave `AUTH_TTL_MIN` at its default (the app login lasts about 15 minutes; a longer reuse window made the last scripts fail with "session lost").
- Criticality: **Standard** (reports and schedules are read-only business data and e-mail; a wrong schedule e-mails business data to a person).
- Scope: the Reports side menu: tab **Invoice Master** (search, filters, table, columns menu, Save Report, paging) and tab **Saved Reports** (Scheduled Reports and Saved Reports panels, the Create Schedule Report pop-up, the scheduled e-mail).
- Reference (not the scenario list): tab "Buyer Report Page" of the manual suite (74 cases, 40 Positive / 34 Negative, never executed). All 74 are mapped to scripts.
- Scenario IDs: `BR-<AREA>-<NN>-<WHAT>`. Areas: LIST, ACT, BULK, SELALL, POP, FREQ, TIME, NAME, MSG, FMT, FMTEXT, BTN, MAIL, RULE, E2E, SAVE, API, GUARD, RESP, UI and **IM** (Invoice Master, added 2026-10-17).
- Locators: `locator-maps/Buyer-Report-Page-Elements.md`. Test cases: `testcases/Buyer-Report-Page-TestCases.md`, `...-UserScenarios.md`.

## Counts (2026-10-17)
131 scripts: 72 Positive, 51 Negative, 8 Edge. 74 are the manual cases, 26 are extras found on the live screens on 2026-10-16, 31 are Invoice Master and flow extras added on 2026-10-17 (BR-IM-01..27, BR-IM-E2E-01..03, BR-UI-02).
**115 run, 16 are NOT EXECUTED** (folder `Not Executed/`): 11 need to read the e-mail in yopmail, 5 cannot be automated (edit schedule, daily/recurring checks, failed generation, schedule keeps running).
Latest result of the 115 that run (full run 2026-10-17T07-44-37Z plus a targeted re-run after fixes): **95 pass, 20 fail; all 20 failures are `@known-defect` scripts** (KI-BR-001..017; one more known-defect script, BR-MAIL-02, is not executed).

## Standing decisions
- **E-mail checks are not executed (owner decision B, 2026-10-17).** yopmail now shows a Cloudflare "Verify you are human" check on the inbox, so the reader sees an empty list. Automation must not bypass a bot check. The 11 scripts keep their bodies, start with `test.fixme`, and sit in `Not Executed/`. To run them again the owner has to clear the check once in a visible browser and agree how the session is reused; until then verify by hand. (Earlier theory that six parallel yopmail sessions were throttled was wrong.)
- **Never touch the reports that already exist** on the account (a scheduled "Test Report", a saved "pending" and three `<script>alert(123)</script>` reports). Tests create `QA-AUTO-...` reports and delete them; `sweepQaReports` removes leftovers after a killed run.
- UAT limits: login is rate-limited (about 8 logins in a few minutes, then up to ~10 minutes locked), one active session per user (do not log in as the buyer while a run is going), the access token lasts about 15 minutes.
- Every test uses the saved login of the run; a `page` fixture clears the cache and writes `session-lost.log` if a page ends up on /login.
- Failures simulated locally (`page.route`) never write to UAT; their handlers ignore a request that is still running when the test ends.

## Live behaviour that differs from the manual suite
- Saved Reports opens **in place**: there is no new tab (the manual note about a new tab does not match). Edit Schedule does not exist on the Scheduled card (only Refresh, Unschedule, Delete).
- Weekly and Monthly show day and month lists; Frequency and Attachment Format are always preselected, so "leave unset" cases do not apply.
- The server reads Schedule Time as **UTC**; the pop-up does not say so.
- Opening a second card closes the first; Unschedule asks nothing; an empty Schedule Time is accepted as 00:00.
- A report saved from the untouched view has an empty preview only when saved before the table loaded; the scripts remove one column first so the save is valid.

## Known defects (expected to fail)
KI-BR-001..017 in `Know Issues/README.md`. Highest severity: empty Schedule Time accepted (004), no timezone statement (011), e-mail lacks the time and the typed Message (012, not executed), no message when the schedule or list request fails (014, 015), page size does nothing (010).

## Open items
OQ-BR-1..6 in `Know Issues/README.md` (sorting, whether saved reports keep filters, independent cards, scheduled card name, the new tab and Edit Schedule, timezone). Not yet checked: what the Invoice Master does when its own list request fails (request name `/auth/invoice/filter` is known), Daily/Weekly/Monthly really repeating (needs e-mail), the Date Type options.

## Update 2026-10-17
Gap review of the live page added the Invoice Master scripts. Run problems found and fixed: network loss mid-run (ERR_INTERNET_DISCONNECTED), login window too long, a route handler that threw when a test ended. Nothing committed, no defect raised.
