# Know Issues — Supplier Help and Support Page

Defects and observations found while building and running the Supplier Help and Support Page suite on UAT (2026-10-09, Chrome, Supplier PRODUBAI AIRLINES - Dubai).
Each issue has its own file, a screenshot taken by the run, the manual test case it relates to and the automated script that reproduces it.
The scripts for these issues are tagged `@known-defect`: they assert the CORRECT behaviour, so they fail until the issue is fixed (and are reported separately, not as new regressions).
**These issues are NOT raised with the development team yet (owner decision 2026-10-13): they are only captured here. They will be raised together once all the modules are finished.**
When an issue is fixed, remove the tag from the script and the "(known defect)" note in the scenario catalog, and set the issue status to Closed here.

| ID | Issue | Severity | Area | Script | Status |
|---|---|---|---|---|---|
| [KI-001](KI-001.md) | Terms & Conditions and Privacy Policy still show Lorem Ipsum placeholder text | High | Help > Terms & Conditions | SHS-TNC-NO-PLACEHOLDER-TEXT | Open |
| [KI-002](KI-002.md) | An open FAQ question cannot be collapsed by clicking it again | Low | Help > FAQ | SHS-FAQ-COLLAPSE-OPEN-QUESTION | Open |
| [KI-003](KI-003.md) | Query Status "Query Type" column shows N/A for every ticket | Medium | Help > Support > Query Status | SHS-QS-QUERY-TYPE-COLUMN-SHOWS-TYPE | Open |
| [KI-004](KI-004.md) | Download action on a ticket always downloads a file named invoice.pdf | Medium | Help > Support > Query Status | SHS-QS-DOWNLOAD-FILENAME-MATCHES-ATTACHMENT | Open |
| [KI-005](KI-005.md) | Upload hint lists DOC and DOCX as allowed, but DOCX files are rejected | Medium | Help > Support > Raise Query > upload | SHS-RQ-UPLOAD-DOC-DOCX-HINT-MISMATCH | Open |
| [KI-006](KI-006.md) | A file of exactly 1 MB is accepted although the rule is "less than 1 MB" | Low | Help > Support > Raise Query > upload | SHS-RQ-UPLOAD-EXACTLY-1MB-REJECTED | Open |
| [KI-007](KI-007.md) | A corrupted file with a .pdf extension is accepted and attached | Medium | Help > Support > Raise Query > upload | SHS-RQ-UPLOAD-CORRUPT-FILE-REJECTED | Open |
| [KI-008](KI-008.md) | Leading/trailing spaces are trimmed in the Subject but sent untrimmed in the query | Low | Help > Support > Raise Query | SHS-RQ-QUERY-LEADING-TRAILING-SPACES-TRIMMED | Open |

## Observations (not defects, no failing script)

- [OBS-001](OBS-001.md) — Send Request is enabled for type "Others" without an attachment, but disabled for every other type

## Open questions for the owner

- **OQ-1 Is a mandatory attachment intended?** ANSWERED 2026-10-13: yes, the file upload is not optional. The app is right; manual case TC_UPLOAD_03 ("optional") was corrected in the Excel manual suite the same day. Scenario SHS-RQ-ATTACHMENT-REQUIRED stays as it is. Only the inconsistency in OBS-001 remains to raise.
- **OQ-2 Is a FAQ accordion that cannot be fully closed intended?** ANSWERED 2026-10-13: no, it is an issue (KI-002). Leave it as is: the scenario SHS-FAQ-COLLAPSE-OPEN-QUESTION stays failing until the app is fixed.

## Limits seen on UAT (not defects; they shape how the suite runs)

- Login is rate-limited: about 8 logins in a few minutes, then roughly 10 minutes locked ("Too many requests. Please try again in N seconds").
- One active session per user: a second login ends the first.
- The upload malware scan is rate-limited ("Too many requests. Please try again in N seconds." under the file field).
- The access token lasts about 10-15 minutes.
