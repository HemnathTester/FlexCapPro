# KI-SE-015 — A double-click on Add Entity leaves the user on the Entity page with no wizard

- Severity: Medium
- Area: Add New Entity
- Status: Open (captured only; not raised with the development team, owner decision 2026-10-13)
- Environment: UAT, Chrome, Supplier PRODUBAI AIRLINES - Dubai, 2026-10-14
- Scripts (tagged `@known-defect`, they assert the correct behaviour and fail until fixed):
  - `SE-ADDENT-SUBMIT-02-DOUBLE-CLICK-SUBMITS-ONCE`

## What happens
After the double-click the pop-up closes and nothing opens.

## What should happen
Same as one click: the wizard opens once.

## Evidence
No screenshot kept (found in an earlier pass); re-run the script to capture one.

## Notes
First live-UI review. Related to KI-SE-005.
