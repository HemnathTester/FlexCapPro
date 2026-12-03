# Buyer Dashboard — Module Plan

Reusable decisions and standing checks for this module. Read before any session on it (RULES.md §5).

- Module folder: `source/web/chrome/specs/Buyer Dashboard/` (one script per scenario ID, shared helper in `_support/dash.ts`, defects in `Know Issues/`, scripts that cannot run in `Not Executed/`).
- Run: `npm run test -- --product=chrome --module="Buyer Dashboard" --no-ask=true` with `WORKERS=4` (about 10 minutes); **run BD-GUARD-01 alone with `WORKERS=1`** (it signs out and in, which ends the session the other workers share and made HOME-01/02 and E2E scripts fail when run together).
- Account: **Buyer** (`BUYER_EMAIL`, `BUYER_PASSWORD`; MILTON BUYERS DUBAI, 1202 invoices, 6 suppliers). Criticality **Critical**.
- Reference (not the scenario list): tab "Buyer Dashboard" of the manual suite (76 cases). All are traced in `Buyer-Dashboard-TestCases.md`.
- The spec files are maintained by hand from 2026-10-22 (the generator `genbd` is not the source any more).

## Counts (2026-10-22)
110 scripts: 82 Positive, 21 Negative, 7 Edge. 10 NOT EXECUTED, 100 run: **82 pass, 18 known defects (KI-BD-001..KI-BD-012)**.

## Standing decisions
- **Read only.** No script pays, uploads a valid file or changes data; writes are blocked with `blockWrites` and failing services are answered locally (statistics, payables list, suppliers list).
- No real uploads (owner decision 2026-10-21): BD-UPL-03 and BD-UPL-04 stay not executed.
- UAT limits: login rate limit (about 8 in a few minutes, then ~10 minutes locked), one active session per user, token ~15 minutes. Probing logins add up: reuse the cached probe session.
- The Dashboard period is fixed to "Last 7 Days"; the figures change daily, so scripts compare the page with the service, never with fixed numbers.

## Differences from the manual sheet
No period selector, no Period/Current/Overdue/Total table, no context filter on Payables, no All Details on Spend Analysis; the Payables page does have Export to Excel / PDF (the manual says "if available").

## Known defects (expected to fail)
KI-BD-001..KI-BD-012 in `Know Issues/README.md`.

## Open questions for the BA
OQ-BD-1..6 in `Know Issues/README.md`.
