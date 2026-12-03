# In-App Notification — Module Plan

Reusable decisions and standing checks for this module. Read before any session on it (RULES.md §5).

- Module folder: `source/web/chrome/specs/In-App Notification/` (one script per scenario ID, shared helper in `_support/notif.ts`, defects in `Know Issues/`, scripts that cannot run in `Not Executed/`).
- Run (three chunks, about 20 minutes with `WORKERS=3`): `npm run test -- --product=chrome --module="In-App Notification" --scenario="IAN-(DATA|SEG|E2E|NE)" --no-ask=true`, then `"IAN-(BELL|BADGE|PANEL|ENT|MOB)"`, then `"IAN-(READ|POLL|PAGE)"` (one command is over the 10-minute foreground limit).
- Accounts: **Buyer** (`BUYER_EMAIL`, MILTON BUYERS DUBAI) and **Supplier** (`SUPPLIER_EMAIL`, PRODUBAI AIRLINES). One login per role per run is cached; UAT allows one session per user. Criticality **Standard**.
- Reference (not the scenario list): tab "In_App Notification" of the manual suite (64 cases). All are traced in `In-App-Notification-TestCases.md`.
- Scripts were generated from tables in the session scratchpad and are now **hand-maintained** (do not regenerate: later edits were made in the spec files).

## Counts (2026-11-04)
155 scripts: 68 Positive, 55 Negative, 32 Edge. 41 NOT EXECUTED, 114 run: **100 pass, 14 known defects (KI-IAN-001..011)**.

## Standing decisions
1. **Nothing changes UAT data.** "Mark as read" is answered locally in every script (the `page` fixture of `buyerTest` / `supplierTest` installs the answer; `markCalls(page)` returns what the page sent). The list is mocked or only read. No invoice, payment or supplier is created; raising invoices needs the owner's approval each time (`cli/raise-test-invoice.mjs`).
2. **Three kinds of script.** *Mocked*: the list is built by `mockList` / `statefulServer` (exact badge and panel rules, including 0, 1, 99, 100 unread and 120 items). *Real data*: `listFor` reads the notification history that earlier real events left on the accounts and checks that each event produced the right notification for the right audience. *Not Executed*: needs a Back Office / admin login or an irreversible action; each has a placeholder with the reason.
3. **Real-data scripts depend on the history staying on UAT** (invoices of 21 Oct to 2 Nov 2026 and earlier). If UAT data is reset they fail on "greater than" checks, not on logic.
4. **The Supplier login opens the entity without invoices.** `listFor` reads every entity the user owns (`/auth/users/businesses`, own ids only) and uses the one with the most notifications; the UI scripts use the entity the login opens. Never query business ids that are not the user's own (an early probe did and was stopped).
5. **Bell visibility.** The bell stays when moving by the left menu and is lost after a refresh away from the Dashboard (KI-IAN-001). Scripts therefore reach other pages with `goMenu` (menu click), never with `page.goto`. `openHome` retries once if the bell is late.
6. **The list is refreshed about every 12 seconds** (IAN-POLL-01). Mocked scripts that need a second answer wait up to 45-60 seconds.
7. **Why manual cases are Not Executed:** KYC, PSP, RM, ticket status, scheduled report, reinstate, offline-payment entry and admin scoping need a Back Office / admin account that is not in `.env`; document-threshold reminders need documents that reach each threshold on a chosen date; invalid-invoice and duplicate-supplier checks need a form that can create a real, undeletable record. Ask the owner for a Back Office / admin login to unlock most of the 41.
8. **Statuses of the page checks:** bell visible, same badge and same list on every Buyer page (6) and Supplier page (6), phone width, dark theme, Back button.
9. Report column "By type" shows `?` for this module (the CLI does not read the type from the catalog for it); the counts in this Plan are the reference.

## Open questions
See `Know Issues/README.md` (OQ-IAN-1..5).
