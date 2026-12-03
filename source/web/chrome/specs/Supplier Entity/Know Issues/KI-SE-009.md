# KI-SE-009 — Spaces only are accepted in Business Name, Address and City of the pop-up

- Severity: Medium
- Area: Add New Entity
- Status: Open (captured only; not raised with the development team, owner decision 2026-10-13)
- Environment: UAT, Chrome, Supplier PRODUBAI AIRLINES - Dubai, 2026-10-14
- Scripts (tagged `@known-defect`, they assert the correct behaviour and fail until fixed):
  - `SE-ADDENT-NAME-05-WHITESPACE-ONLY-BUSINESS-NAME-REJECTED`
  - `SE-ADDENT-ADDR-05-WHITESPACE-ONLY-ADDRESS-REJECTED`
  - `SE-ADDENT-CITY-05-WHITESPACE-ONLY-CITY-REJECTED`

## What happens
Three spaces are accepted, no message is shown and Add Entity is enabled.

## What should happen
Spaces only are the same as empty: the "required" message shows and Add Entity stays disabled.

## Evidence
No screenshot kept (found in an earlier pass); re-run the script to capture one.

## Notes
First live-UI review.
