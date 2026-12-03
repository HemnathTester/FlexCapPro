# KI-SE-021 — A Business Name of digits only or symbols only is accepted in the pop-up

- Severity: Low
- Area: Add New Entity
- Status: Open (captured only; not raised with the development team, owner decision 2026-10-13)
- Environment: UAT, Chrome, Supplier PRODUBAI AIRLINES - Dubai, 2026-10-14
- Scripts (tagged `@known-defect`, they assert the correct behaviour and fail until fixed):
  - `SE-ADDENT-NAME-08-NUMBERS-OR-SYMBOLS-ONLY-NAME-REJECTED`

## What happens
"12345" and "!!!@@@###" are accepted and Add Entity is enabled.

## What should happen
A business name contains letters: such values are refused with a message. Rule to be confirmed with the BA.

## Evidence
Screenshot taken by the run: `evidence/KI-SE-021-addent-name-08-numbers-or-symbols-only-name-rejected.png`.

## Notes
UI gap review.
