# KI-SE-023 — An IBAN pasted with spaces is cut short

- Severity: High
- Area: Wizard > Bank Account Details
- Status: Open (captured only; not raised with the development team, owner decision 2026-10-13)
- Environment: UAT, Chrome, Supplier PRODUBAI AIRLINES - Dubai, 2026-10-14
- Scripts (tagged `@known-defect`, they assert the correct behaviour and fail until fixed):
  - `SE-WIZ-BANK-IBAN-05-IBAN-LETTERS-UPPERCASED-AND-SPACES-REMOVED`

## What happens
The box allows 25 characters counted BEFORE it removes the spaces, so "ae27 8347 8738 2784 2378 347" ends as AE278347873827842378 (20 characters) and the bank details are wrong.

## What should happen
The IBAN is cleaned first, then limited: AE278347873827842378347.

## Evidence
Screenshot taken by the run: `evidence/KI-SE-023-wiz-bank-iban-05-iban-letters-uppercased-and-spaces-removed.png`.

## Notes
UI gap review.
