# KI-SE-014 — The pop-up City keeps digits and punctuation but the wizard City keeps letters only

- Severity: Medium
- Area: Add New Entity > wizard
- Status: Open (captured only; not raised with the development team, owner decision 2026-10-13)
- Environment: UAT, Chrome, Supplier PRODUBAI AIRLINES - Dubai, 2026-10-14
- Scripts (tagged `@known-defect`, they assert the correct behaviour and fail until fixed):
  - `SE-ADDENT-CITY-06-CITY-KEPT-AS-TYPED-IN-WIZARD`

## What happens
"Port 7 (North)" arrives in the wizard as "Port  North"; a City of digits arrives empty.

## What should happen
Both screens apply the same rule: the value arrives unchanged, or the pop-up refuses it.

## Evidence
No screenshot kept (found in an earlier pass); re-run the script to capture one.

## Notes
First live-UI review.
