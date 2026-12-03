# KI-SE-006 — When the entity list cannot be loaded the page says "No Entities found"

- Severity: High
- Area: Entity > list
- Status: Open (captured only; not raised with the development team, owner decision 2026-10-13)
- Environment: UAT, Chrome, Supplier PRODUBAI AIRLINES - Dubai, 2026-10-14
- Scripts (tagged `@known-defect`, they assert the correct behaviour and fail until fixed):
  - `SE-ENT-API-01-LIST-FAILURE-SHOWS-ERROR-NOT-EMPTY-STATE`

## What happens
With the list request answering HTTP 500 the page shows the normal empty state, as if the account had no entities.

## What should happen
A clear error message (and a way to retry); never the empty state.

## Evidence
No screenshot kept (found in an earlier pass); re-run the script to capture one.

## Notes
Found in the first live-UI review (2026-10-14). Failure simulated locally.
