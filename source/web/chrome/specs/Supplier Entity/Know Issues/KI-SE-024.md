# KI-SE-024 — A trailing space in the pop-up Business Name is carried into the wizard

- Severity: Low
- Area: Add New Entity > wizard
- Status: Open (captured only; not raised with the development team, owner decision 2026-10-13)
- Environment: UAT, Chrome, Supplier PRODUBAI AIRLINES - Dubai, 2026-10-14
- Scripts (tagged `@known-defect`, they assert the correct behaviour and fail until fixed):
  - `SE-ADDENT-NAME-09-TRAILING-SPACE-TRIMMED-IN-WIZARD`

## What happens
"Acme Trading " (with a space at the end) arrives in Business Info with the space.

## What should happen
Surrounding spaces are removed.

## Evidence
Screenshot taken by the run: `evidence/KI-SE-024-addent-name-09-trailing-space-trimmed-in-wizard.png`.

## Notes
UI gap review.
