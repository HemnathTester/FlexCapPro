# KI-SE-016 — Names lose accented letters, apostrophes, hyphens, "&", "." and digits without any message

- Severity: High
- Area: Wizard > Stakeholder / Signatory / Admin Name and Bank Account Name
- Status: Open (captured only; not raised with the development team, owner decision 2026-10-13)
- Environment: UAT, Chrome, Supplier PRODUBAI AIRLINES - Dubai, 2026-10-14
- Scripts (tagged `@known-defect`, they assert the correct behaviour and fail until fixed):
  - `SE-WIZ-SH-NAME-06-NAME-WITH-ACCENT-APOSTROPHE-HYPHEN-KEPT`
  - `SE-WIZ-AS-NAME-06-NAME-WITH-ACCENT-APOSTROPHE-HYPHEN-KEPT`
  - `SE-WIZ-ADMIN-NAME-05-NAME-WITH-ACCENT-APOSTROPHE-HYPHEN-KEPT`
  - `SE-WIZ-BANK-ACCNAME-06-ACCOUNT-NAME-WITH-AMPERSAND-HYPHEN-DOT-KEPT`

## What happens
"José Müller" becomes "Jos Mller", "O'Brien-Smith" becomes "OBrienSmith", "Smith & Sons Trading Co." becomes "Smith  Sons Trading Co". The user is not told. For the Account Name a changed name will not match the bank letter.

## What should happen
Real names are kept as typed (or refused with a message saying which characters are allowed).

## Evidence
Screenshot taken by the run: `evidence/KI-SE-016-wiz-sh-name-06-name-with-accent-apostrophe-hyphen-kept.png`.

## Notes
Found by the UI gap review (2026-10-14).
