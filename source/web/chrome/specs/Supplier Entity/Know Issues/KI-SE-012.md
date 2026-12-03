# KI-SE-012 — The trash icon on a bank account row does nothing

- Severity: High
- Area: Wizard > Bank Account Details
- Status: Open (captured only; not raised with the development team, owner decision 2026-10-13)
- Environment: UAT, Chrome, Supplier PRODUBAI AIRLINES - Dubai, 2026-10-14
- Scripts (tagged `@known-defect`, they assert the correct behaviour and fail until fixed):
  - `SE-WIZ-BANK-DEL-01-DELETE-ACCOUNT-REMOVES-ROW`

## What happens
Clicking delete gives no confirmation, sends no request and the row stays.

## What should happen
The account is removed (after a confirmation if the product wants one).

## Evidence
No screenshot kept (found in an earlier pass); re-run the script to capture one.

## Notes
First live-UI review.
