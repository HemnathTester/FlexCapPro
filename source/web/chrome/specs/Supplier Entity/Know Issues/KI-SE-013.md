# KI-SE-013 — Number of Entities accepts 0

- Severity: Low
- Area: Wizard > Business Info
- Status: Open (captured only; not raised with the development team, owner decision 2026-10-13)
- Environment: UAT, Chrome, Supplier PRODUBAI AIRLINES - Dubai, 2026-10-14
- Scripts (tagged `@known-defect`, they assert the correct behaviour and fail until fixed):
  - `SE-WIZ-BIZ-OUTLETS-05-ZERO-NUMBER-OF-ENTITIES-REJECTED`

## What happens
0 is accepted with no message.

## What should happen
A business has at least one entity: 0 is rejected. Rule not confirmed with the BA.

## Evidence
No screenshot kept (found in an earlier pass); re-run the script to capture one.

## Notes
First live-UI review.
