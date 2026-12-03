# Know Issues — Buyer Help and Support Page

Defects and observations found while building and running the Buyer Help and Support Page suite on UAT (2026-10-21, Chrome, Buyer MILTON BUYERS DUBAI).
Each issue has its own file, a screenshot taken by the run, the manual test case it relates to and the automated script that reproduces it.
The scripts for these issues are tagged `@known-defect`: they assert the CORRECT behaviour, so they fail until the issue is fixed (and are reported separately, not as new regressions).
IDs use the prefix `KI-BHS-`. Eight of the eleven issues are the same defects as on the Supplier Help page (`KI-001..008` there): the two pages share one implementation.
**These issues are NOT raised with the development team yet (standing owner decision): they are only captured here and will be raised together once all the modules are finished.**
When an issue is fixed, remove the tag from the script and the "(known defect)" note in the scenario catalog, and set the issue status to Closed here.

| ID | Issue | Severity | Area | Script | Status |
|---|---|---|---|---|---|
| [KI-BHS-001](KI-BHS-001.md) | Terms & Conditions and Privacy Policy still show Lorem Ipsum placeholder text | High | Help > Terms & Conditions | BHS-TNC-NO-PLACEHOLDER-TEXT | Open |
| [KI-BHS-002](KI-BHS-002.md) | An open FAQ question cannot be collapsed by clicking it again | Low | Help > FAQ | BHS-FAQ-COLLAPSE-OPEN-QUESTION | Open |
| [KI-BHS-003](KI-BHS-003.md) | Query Status "Query Type" column shows N/A for every ticket | Medium | Help > Support > Query Status | BHS-QS-QUERY-TYPE-COLUMN-SHOWS-TYPE | Open |
| [KI-BHS-004](KI-BHS-004.md) | Download action on a ticket always downloads a file named invoice.pdf | Medium | Help > Support > Query Status | BHS-QS-DOWNLOAD-FILENAME-MATCHES-ATTACHMENT | Open |
| [KI-BHS-005](KI-BHS-005.md) | Upload hint lists DOC and DOCX as allowed, but DOCX files are rejected | Medium | Help > Support > Raise Query > upload | BHS-RQ-UPLOAD-DOC-DOCX-HINT-MISMATCH | Open |
| [KI-BHS-006](KI-BHS-006.md) | A file of exactly 1 MB is accepted although the rule is "less than 1 MB" | Low | Help > Support > Raise Query > upload | BHS-RQ-UPLOAD-EXACTLY-1MB-REJECTED | Open |
| [KI-BHS-007](KI-BHS-007.md) | A corrupted file with a .pdf extension is accepted and attached | Medium | Help > Support > Raise Query > upload | BHS-RQ-UPLOAD-CORRUPT-FILE-REJECTED | Open |
| [KI-BHS-008](KI-BHS-008.md) | Leading/trailing spaces are trimmed in the Subject but sent untrimmed in the query | Low | Help > Support > Raise Query | BHS-RQ-QUERY-LEADING-TRAILING-SPACES-TRIMMED | Open |
| [KI-BHS-009](KI-BHS-009.md) | The FAQ on the buyer's Help page is written for suppliers | Low | Help > FAQ | BHS-FAQ-ANSWERS-ARE-WRITTEN-FOR-BUYERS | Open |
| [KI-BHS-010](KI-BHS-010.md) | When the ticket list cannot be loaded Query Status says "No Tickets has been raised" | High | Help > Support > Query Status | BHS-QS-FAILING-TICKET-LIST-SHOWS-AN-ERROR | Open |
| [KI-BHS-011](KI-BHS-011.md) | A line break typed in the query is turned into a space | Low | Help > Support > Raise Query | BHS-RQ-LINE-BREAKS-IN-THE-QUERY-ARE-KEPT | Open |

## Observations (not defects, no failing script)

- [OBS-BHS-001](OBS-BHS-001.md) — Send Request is enabled for type "Others" without an attachment, but disabled for every other type

## Open questions for the business analyst

- **OQ-BHS-1:** Should the buyer have its own FAQ? Today the buyer sees the supplier's FAQ ("Suppliers have the convenience of submitting invoices ...", KI-BHS-009).
- **OQ-BHS-2:** The empty Query Status list says "No Tickets has been raised." (grammar: "No tickets have been raised."). Confirm the wording.
- **OQ-BHS-3:** A line break typed in the query becomes a space (KI-BHS-011). Should line breaks be kept?
- **Carried over from the supplier module (owner, 2026-10-13):** the attachment is mandatory (the manual TC_UPLOAD_03 was corrected) and a FAQ that cannot be closed is an issue (KI-BHS-002).

## Observations that are not defects
- The upload messages have new wording since the Supplier module was written (2026-10-09): an empty file now says "No file was received, or the file is empty. Please select a file that contains data and upload it again.", a flagged file "This file was blocked because the security scan flagged it as unsafe or corrupted. ...", an unsupported type "This file type isn't supported - the file's content was detected as an unrecognised format. Accepted formats: JPG, PDF, PNG." The scripts follow the live text.
- Login goes straight to the Dashboard (no entity picker for this buyer).

## Limits seen on UAT (not defects; they shape how the suite runs)
- Login is rate-limited (about 8 in a few minutes, then up to ~10 minutes locked), only one session per user is active, the malware scan call is rate-limited ("Too many requests. Please try again in N seconds"; the upload helper waits it out) and a ticket cannot be deleted.
