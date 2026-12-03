# Know Issues — Buyer Dashboard

Defects found while building and running the Buyer Dashboard suite on UAT (2026-10-21/22, Chrome, Buyer MILTON BUYERS DUBAI).
Each issue has its own file, a screenshot taken by the run, the manual test cases it relates to and the automated scripts that reproduce it.
The scripts for these issues are tagged `@known-defect`: they assert the CORRECT behaviour, so they fail until the issue is fixed (and are reported separately, not as new regressions).
IDs use the prefix `KI-BD-`.
**These issues are NOT raised with the development team yet (standing owner decision): they are only captured here and will be raised together once all the modules are finished.**
When an issue is fixed, remove the tag from the scripts and the "(known defect)" note in the scenario catalog, and set the issue status to Closed here.

| ID | Issue | Severity | Area | Scripts | Status |
|---|---|---|---|---|---|
| [KI-BD-001](KI-BD-001.md) | Aging Interval accepts 0 and keeps it in the box | Low | Dashboard > Invoice Aging | 1 | Open |
| [KI-BD-002](KI-BD-002.md) | A failing statistics or Payables service shows zeros / an empty grid, not an error | High | Dashboard and Payables | 2 | Open |
| [KI-BD-003](KI-BD-003.md) | "Click to add a card & complete setup" does nothing | Medium | Dashboard > verification banner | 1 | Open |
| [KI-BD-004](KI-BD-004.md) | The aging bucket counts add up to 80 but the Overdue Invoices tile says 85 | Medium | Dashboard > Invoice Aging vs Payables | 1 | Open |
| [KI-BD-005](KI-BD-005.md) | Selecting a listed supplier in Spend Analysis returns "You do not have access to this business." (403) | Medium | Dashboard > Spend Analysis | 1 | Open |
| [KI-BD-006](KI-BD-006.md) | All Details on Payments Due and Invoice Settled opens Payables with an empty list (the list is never requested) | High | Dashboard > All Details | 3 | Open |
| [KI-BD-007](KI-BD-007.md) | Choosing a Relationship Manager or supplier without data raises a script error ("createPopper is not a function") | Low | Dashboard > pill filters | 2 | Open |
| [KI-BD-008](KI-BD-008.md) | Due Amount is not Invoice Amount minus Settled Amount for some invoices | Medium | Payables > grid | 1 | Open |
| [KI-BD-009](KI-BD-009.md) | The Payables page-size choice changes the label but the grid keeps showing 10 rows | Medium | Payables > page size | 1 | Open |
| [KI-BD-010](KI-BD-010.md) | Dashboard and Payables disagree on the pending totals (and the pending chart script fails) | Medium | Dashboard vs Payables | 3 | Open |
| [KI-BD-011](KI-BD-011.md) | A period with no invoices shows 100.00% in the comparison row | Low | Dashboard > Stats table | 1 | Open |
| [KI-BD-012](KI-BD-012.md) | With no connected suppliers the Suppliers page stays on its loading skeleton and shows no empty-state message | Medium | Suppliers page | 1 | Open |

18 scripts are tagged `@known-defect` and fail on purpose.

## Open questions for the business analyst

- **OQ-BD-1:** The manual cases talk about a period selector ("Last 7 Days"); the live Dashboard has none: "Last 7 Days" is a fixed label (BD-STA-02 not executed).
- **OQ-BD-2:** What clears the verification banner (BD-BAN-03)? A card is saved and the banner still shows (see OQ-BC-4 in Buyer Add Card).
- **OQ-BD-3:** Is Due Amount allowed to differ from Invoice Amount minus Settled Amount (credit notes, partial payments)? See KI-BD-008.
- **OQ-BD-4:** The manual "Period / Current / Overdue / Total" table does not exist on the Dashboard (BD-PAID-04, BD-CAL-19 not executed).
- **OQ-BD-5:** The Payables page has no context filter dropdown (BD-PAY-04 not executed).
- **OQ-BD-6:** Should All Details open the filtered list behind the block (KI-BD-006)?

## Observations (not defects)

- The aging boxes keep three digits (Interval) and one digit (Number of Intervals): 9999 becomes 999 and 100 becomes 1 (BD-AGE-08, BD-AGE-09).
- The sample payment CSV holds the header row only (BD-UPL-02).
- A CSV with only the header row passes the malware scan and enables Generate Payment File (BD-UPL-06). An earlier note that it was reported as "contains malware" was a mistake caused by the script blocking the read-only scan request, and was withdrawn on 2026-10-22.
- Payables has Export to Excel and Export to PDF buttons (BD-PAY-16, BD-PAY-17); only the download is checked.
- The buyer has 1202 invoices; Payables pages are drawn with `.page-number-btn` and `.page-nav-btn`.
