# KI-SE-010 — A too-short Business Name says "required" instead of explaining the minimum length

- Severity: Low
- Area: Add New Entity
- Status: Open (captured only; not raised with the development team, owner decision 2026-10-13)
- Environment: UAT, Chrome, Supplier PRODUBAI AIRLINES - Dubai, 2026-10-14
- Scripts (tagged `@known-defect`, they assert the correct behaviour and fail until fixed):
  - `SE-ADDENT-NAME-07-SHORT-NAME-MESSAGE-EXPLAINS-MINIMUM-LENGTH`

## What happens
"AB" shows "Business Name is required" although a value was typed (3 characters are needed).

## What should happen
A message that states the 3-character minimum.

## Evidence
No screenshot kept (found in an earlier pass); re-run the script to capture one.

## Notes
First live-UI review.
