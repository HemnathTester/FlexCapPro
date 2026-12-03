# AI Utilization Log

Log every real AI invocation (diagnosis, screen-mismatch adaptation, halt recovery, generation).

| Date | Run ID | Scenario ID | Trigger (failure / mismatch / halt / generation) | Outcome | Adaptation logged in Plan? |
|------|--------|-------------|--------------------------------------------------|---------|----------------------------|
| 2026-10-09 | - | SHS-* (module) | generation | Mapped live Help screens, wrote 40 scenarios, specs, test-case docs, locator map and Plan | Yes (Supplier-Help-Support-Plan.md) |
| 2026-10-09 | 2026-10-09T07-11-07-370Z | 26 scenarios | failure diagnosis | Found one-active-session-per-user conflict and upload-scan rate limit; fixed helper (session cache, retry), logout confirmation, grid waits | Yes (Plan decisions 2-4) |
| 2026-10-09 | 2026-10-09T07-27-10-005Z | SHS-RQ-UPLOAD-REJECTED-FORMATS | failure diagnosis | Race: rate-limit text read before it rendered; `attach()` now waits for the scan response | Yes (Plan decision 4) |
| 2026-10-09 | 2026-10-09T07-11-07-370Z | SHS-FAQ-ACCORDION-SINGLE-OPEN | screen mismatch | Collapse-on-second-click expectation absent in live app; split into SHS-FAQ-COLLAPSE-OPEN-QUESTION (known defect) | Yes (Plan, known defects) |
| 2026-10-09 | - | SHS-* (73 scripts) | generation | Split bundled scenarios into one script per manual case, wrote Know Issues, regenerated catalog / coverage / test-case docs from one table | Yes (Supplier-Help-Support-Plan.md) |
| 2026-10-09 | 2026-10-09T10-31-56-026Z | SHS-RQ-BOTH-COUNTERS-INDEPENDENT-LIVE, SHS-QS-TICKET-NUMBERS-UNIQUE-AND-INCREASING | failure diagnosis | Script assumptions wrong (leading space dropped by the Subject; newest ticket is not the highest). Specs corrected | Yes |
| 2026-10-09 | 2026-10-09T10-31-56-026Z | SHS-RQ-UPLOAD-CORRUPT-FILE-REJECTED | false pass found in screenshot review | Scan was rate-limited so nothing was attached; attach() rewritten to wait for the scan result | Yes (Plan decision 7) |
| 2026-10-09 | 2026-10-09T10-45-25-894Z | 12 scenarios | failure diagnosis | UAT login lockout at the start of a run failed every scenario; login() now waits and retries | Yes (Plan decision 7b) |
| 2026-10-13 | 2026-10-13T11-54-52-650Z | SE-* (33 scripts) | generation | Wrote test-case docs, user scenarios, locator map, Plan, catalog and coverage rows and Know Issues for the already-built Supplier Entity scripts (from the manual tab, the specs and the run evidence). Documents only; no script changed, no AI diagnosis in the run | Yes (Supplier-Entity-Plan.md) |
| 2026-11-04 | 2026-11-04T11-02-41-437Z, 2026-11-04T11-04-49-615Z, 2026-11-04T11-07-58-597Z | IAN-* (155 scripts) | generation | Mapped the live bell UI and the front-end code, wrote 155 scenarios, specs, helper, test-case docs, user scenarios, locator map, Plan, catalog / coverage rows and Know Issues KI-IAN-001..011 | Yes (In-App-Notification-Plan.md) |
| 2026-11-04 | ian-r2 (local run) | IAN-DATA-01..10, IAN-PANEL-02/03/10/11 | failure diagnosis | Supplier login opens the entity without invoices: listFor now reads the user's own entities and picks the richest; role name typo ('Buyer') fixed; bell retry added to openHome | Yes (Plan decision 4, 5) |
