# Know Issues — Buyer Report Page

Defects and observations found while building and running the Buyer Report Page suite on UAT (2026-10-16 and 2026-10-17, Chrome, Buyer MILTON BUYERS DUBAI).
Each issue has its own file, a screenshot taken by the run where one helps, the manual test case it relates to and the automated script that reproduces it.
The scripts for these issues are tagged `@known-defect`: they assert the CORRECT behaviour, so they fail until the issue is fixed (and are reported separately, not as new regressions).
IDs use the prefix `KI-BR-` so they never clash with the Help module's `KI-001..008` or the Entity module's `KI-SE-`.
**These issues are NOT raised with the development team yet (standing owner decision): they are only captured here and will be raised together once all the modules are finished.**
When an issue is fixed, remove the tag from the script and the "(known defect)" note in the scenario catalog, and set the issue status to Closed here.

| ID | Issue | Severity | Area | Script (module-area-number; full IDs inside each file) | Status |
|---|---|---|---|---|---|
| [KI-BR-001](KI-BR-001.md) | The Credit Note column of a saved report has the heading "Null" and empty cells | Medium | Saved Reports > report card preview | BR-LIST-03 | Open |
| [KI-BR-002](KI-BR-002.md) | Opening a second report card closes the first one | Low | Saved Reports > report cards | BR-ACT-07 | Open |
| [KI-BR-003](KI-BR-003.md) | Select All stays ticked after one card is unticked | Low | Saved Reports > Select All | BR-SELALL-04 | Open |
| [KI-BR-004](KI-BR-004.md) | A schedule with no Schedule Time is accepted and runs at 00:00 with no message | High | Create Schedule Report pop-up > Schedule Time | BR-TIME-02, BR-RULE-03 | Open |
| [KI-BR-005](KI-BR-005.md) | Report Name and Message have no length limit | Medium | Create Schedule Report pop-up > Report Name and Message | BR-NAME-03, BR-MSG-03 | Open |
| [KI-BR-006](KI-BR-006.md) | Script text in Report Name and Message is sent exactly as typed | Medium | Create Schedule Report pop-up > Report Name and Message | BR-NAME-04, BR-MSG-03 | Open |
| [KI-BR-007](KI-BR-007.md) | Spaces around the name are kept and a name of only spaces is accepted | Medium | Create Schedule Report pop-up > Report Name | BR-NAME-05, BR-NAME-07 | Open |
| [KI-BR-008](KI-BR-008.md) | The Scheduled card shows the saved report name, not the Report Name typed in the schedule | Low | Saved Reports > Scheduled Reports panel | BR-NAME-06 | Open |
| [KI-BR-009](KI-BR-009.md) | PAID and PARTIALLY PAID are each listed twice in the status filter | Low | Invoice Master > Invoice Status filter | BR-IM-10 | Open |
| [KI-BR-010](KI-BR-010.md) | Choosing 20, 50 or 100 per page changes the label but the table keeps 10 rows | High | Invoice Master > paging | BR-IM-18 | Open |
| [KI-BR-011](KI-BR-011.md) | The pop-up does not say which timezone the Schedule Time uses (the server uses UTC) | High | Create Schedule Report pop-up > Schedule Time | BR-TIME-04 | Open |
| [KI-BR-012](KI-BR-012.md) | The scheduled e-mail has no generated time and does not carry the typed Message | High | Scheduled e-mail | BR-MAIL-02 | Open |
| [KI-BR-013](KI-BR-013.md) | Unschedule (single and bulk) runs at once without asking for confirmation | Medium | Saved Reports > Unschedule | BR-ACT-09, BR-BULK-06 | Open |
| [KI-BR-014](KI-BR-014.md) | When the schedule request fails the pop-up shows no message | High | Create Schedule Report pop-up > Schedule Report | BR-API-02 | Open |
| [KI-BR-015](KI-BR-015.md) | When the report list cannot be loaded the panels look empty instead of showing an error | High | Saved Reports > list | BR-API-01 | Open |
| [KI-BR-016](KI-BR-016.md) | Saving before the table has loaded stores a report with no columns (blank preview) | Medium | Invoice Master > Save Report | BR-SAVE-05 | Open |
| [KI-BR-017](KI-BR-017.md) | A Monthly schedule for 31 February is accepted | Medium | Create Schedule Report pop-up > Monthly | BR-FREQ-08 | Open |

## Open questions for the business analyst
- **OQ-BR-1:** Is sorting expected on the Invoice Master table? Clicking a column heading (for example Invoice Number) changes nothing on 2026-10-17. No script was written until this is answered.
- **OQ-BR-2:** Should a saved report keep the filters (status, search) that were set when it was saved? Today the run only records the statuses seen in the saved preview (BR-IM-E2E-01 logs them); it does not assert either answer.
- **OQ-BR-3:** Should several report cards stay open together (the manual case says yes, the page closes the first)? See KI-BR-002.
- **OQ-BR-4:** Should the Scheduled card show the Report Name typed in the schedule? See KI-BR-008.
- **OQ-BR-5:** The manual note says a saved report opens a new tab. No new tab exists on the Saved Reports screen (clicking the name does nothing; the report opens in place with the arrow). Is a "report viewer" tab planned? Edit Schedule (manual TC_E2E_03, TC_EMAIL_06) is also missing from the screen.
- **OQ-BR-6:** What timezone should Schedule Time use (the server uses UTC)? See KI-BR-011.

## Observations that are not defects
- The Invoice Master search filters as you type, ignores case and shows "No Invoices Found" when nothing matches; script and SQL text typed there find nothing and run nothing (BR-IM-22..26 pass).
- A report saved without touching the columns has an empty preview only when saved before the table loaded (KI-BR-016); otherwise a default Threshold Deviation Days column is removed by the scripts so the save is valid.
