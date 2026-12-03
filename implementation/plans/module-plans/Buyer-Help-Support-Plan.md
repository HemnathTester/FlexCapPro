# Buyer Help and Support Page — Module Plan

Reusable decisions and standing checks for this module. Read before any session on it (RULES.md §5).

- Module folder: `source/web/chrome/specs/Buyer Help and Support Page/` (one script per scenario ID, shared helper in `_support/help.ts`, defects written up in `Know Issues/`, scripts that cannot run in `Not Executed/`)
- Run: `npm run test -- --product=chrome --module="Buyer Help and Support Page" --no-ask=true` with **`WORKERS=1`** (about 10 minutes). With two workers the scenarios that log in again or log out (BHS-NAV-SIGNIN-TO-HELP-FLOW, BHS-SESSION-LOGOUT-THEN-BACK, BHS-SESSION-EXPIRED-MID-SESSION) end the one allowed session of the user and make the other worker fail with "session lost".
- Account: **Buyer** (`BUYER_EMAIL`, `BUYER_PASSWORD`; MILTON BUYERS DUBAI). Criticality **Light**.
- Reference (not the scenario list): tab "Buyer Help and Support Page" of the manual suite (54 cases: 37 Positive, 17 Negative). All 54 are mapped.
- Built from the Supplier Help and Support Page module (same screens): scripts were copied with the `BHS-` prefix, the buyer login and the buyer wording (generator `genbhs`, see the task log); the supplier-only entity-switch scenario was dropped. Locators: `locator-maps/Buyer-Help-Support-Elements.md`. Test cases: `testcases/Buyer-Help-Support-TestCases.md`, `...-UserScenarios.md`.

## Counts (2026-10-21)
83 scripts: 43 Positive, 23 Negative, 17 Edge. 54 are the manual cases, 29 are extras (18 inherited from the Supplier module, 12 found on the Buyer page: one finding on the FAQ and eleven from a page-level gap review).
**81 run, 2 are NOT EXECUTED** (`Not Executed/`: BHS-FAQ-EMPTY-STATE-MESSAGE needs a back-end change to empty the FAQ; BHS-QS-OTHER-ENTITY-TICKETS-NOT-VISIBLE needs a second buyer user).
Latest result of the 81 that run: **70 pass, 11 fail; all 11 failures are `@known-defect` scripts** (KI-BHS-001..011).

## Standing decisions
- **Tickets cannot be deleted.** Five scripts raise a real ticket per run (owner decision 2026-10-21, same as the Supplier module); the scripts that only need a ticket reuse the one raised earlier in the run (`ensureTicket`, run-scoped file `tickets-buyer-help.json`); every other submit is blocked or answered locally. Tickets raised so far: BUSPAY000000037, TECAPI000000038, BUSPAY000000039, BUSTRA000000040, BUSINV000000041, plus one shared ticket in the re-run.
- The empty ticket list (TC_QSTATUS_06) is checked by answering `raised-by/me` empty locally: it was empty only before the first ticket, and a ticket cannot be removed.
- Owner decisions carried over from the Supplier module (2026-10-13): the attachment is mandatory; a FAQ that cannot be closed is an issue (KI-BHS-002).
- UAT limits: login rate limit (about 8 in a few minutes, then ~10 minutes locked), one active session per user, token ~15 minutes, malware-scan rate limit (the upload helper waits out "Too many requests"), one login per run cached 8 minutes with a lock file.

## Differences from the Supplier module
- No entity picker after login; Help is `/help` in both portals but the Buyer menus are `/freightForwarders/...`.
- The buyer has no tickets at first, so the empty-state scenario is runnable (answered locally) instead of blocked.
- Upload message wording changed since 2026-10-09 (see Know Issues > Observations); the scripts follow the live text.
- The FAQ is written for suppliers (KI-BHS-009).

## Known defects (expected to fail)
KI-BHS-001..011 in `Know Issues/README.md`: Lorem Ipsum legal text (001), FAQ cannot be collapsed (002), Query Type column shows N/A (003), every download is invoice.pdf (004), DOC/DOCX hint mismatch (005), 1 MB accepted (006), corrupted PDF accepted (007), query spaces not trimmed (008), FAQ written for suppliers (009), a failed ticket list shown as "No Tickets has been raised" (010), line breaks removed from the query (011).

## Open items
OQ-BHS-1..3 in `Know Issues/README.md`. Not attempted: production Terms text, ticket sequence under load, support-side ticket updates (back office), a second buyer user for ticket isolation.

## Update 2026-10-21
Built from the Supplier module, run (55 pass, 14 fail), fixed script differences (file names, current upload wording, ticket needed before the status check, one worker) and re-ran: 70 pass, 11 known-defect failures. Nothing committed, no defect raised.
