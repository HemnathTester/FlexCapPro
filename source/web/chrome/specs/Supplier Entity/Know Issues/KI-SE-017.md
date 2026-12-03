# KI-SE-017 — A decimal point typed in a number box is removed silently, so the value grows ten times or more

- Severity: High
- Area: Wizard > Business Info (five volume boxes, Years in Business, Number of Entities, Number of Employees) and Share Percentage
- Status: Open (captured only; not raised with the development team, owner decision 2026-10-13)
- Environment: UAT, Chrome, Supplier PRODUBAI AIRLINES - Dubai, 2026-10-14
- Scripts (tagged `@known-defect`, they assert the correct behaviour and fail until fixed):
  - `SE-WIZ-BIZ-ANNUAL-06-DECIMAL-ANNUAL-PROJECTED-VOLUME-NOT-SILENTLY-CHANGED`
  - `SE-WIZ-BIZ-MONTHVOL-06-DECIMAL-EXPECTED-MONTHLY-TRANS-VOLUME-NOT-SILENTLY-CHANGED`
  - `SE-WIZ-BIZ-AVGVAL-06-DECIMAL-AVERAGE-TRANSACTION-VALUE-NOT-SILENTLY-CHANGED`
  - `SE-WIZ-BIZ-MAXDAILY-06-DECIMAL-MAXIMUM-DAILY-VOLUME-NOT-SILENTLY-CHANGED`
  - `SE-WIZ-BIZ-HIGHTXN-06-DECIMAL-HIGHEST-SINGLE-TRANSACTION-VALUE-NOT-SILENTLY-CHANGED`
  - `SE-WIZ-BIZ-YEARS-05-DECIMAL-YEARS-IN-BUSINESS-NOT-SILENTLY-CHANGED`
  - `SE-WIZ-BIZ-EMPLOYEES-05-DECIMAL-EMPLOYEES-NOT-SILENTLY-CHANGED`
  - `SE-WIZ-BIZ-OUTLETS-06-DECIMAL-ENTITIES-NOT-SILENTLY-CHANGED`

## What happens
Typing 1000.50 gives 100050 and 7.5 gives 75; no message. These figures feed the risk and limit decisions. (The Share Percentage box was not confirmed to behave the same: its script records it.)

## What should happen
The point is kept, the value is cut at the point, or a message says decimals are not allowed.

## Evidence
Screenshot taken by the run: `evidence/KI-SE-017-wiz-biz-annual-06-decimal-annual-projected-volume-not-silently-changed.png`.

## Notes
UI gap review.
