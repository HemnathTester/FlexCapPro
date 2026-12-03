# KI-SE-022 — Spaces only in some wizard boxes block the step with no message under the box

- Severity: Medium
- Area: Wizard > Business Info
- Status: Open (captured only; not raised with the development team, owner decision 2026-10-13)
- Environment: UAT, Chrome, Supplier PRODUBAI AIRLINES - Dubai, 2026-10-14
- Scripts (tagged `@known-defect`, they assert the correct behaviour and fail until fixed):
  - `SE-WIZ-BIZ-NAME-05-WHITESPACE-ONLY-BUSINESS-NAME-REJECTED`
  - `SE-WIZ-BIZ-ADDR1-05-WHITESPACE-ONLY-ADDRESS-LINE-1-REJECTED`
  - `SE-WIZ-BIZ-NATURE-05-WHITESPACE-ONLY-NATURE-OF-BUSINESS-REJECTED`
  - `SE-WIZ-BIZ-VAT-05-WHITESPACE-ONLY-VAT-REGISTRATION-NUMBER-REJECTED`
  - `SE-WIZ-BIZ-WEB-04-WHITESPACE-ONLY-WEBSITE-ADDRESS-REJECTED`

## What happens
The step does not complete (correct) but Business Name, Address Line 1, Nature of Business, VAT Registration Number and Website Address show no "required" message, so the user cannot tell which box is wrong. City, TRN, ZIP and Commercial License Number do show one.

## What should happen
Every mandatory box shows its "required" message.

## Evidence
Screenshot taken by the run: `evidence/KI-SE-022-wiz-biz-name-05-whitespace-only-business-name-rejected.png`.

## Notes
UI gap review.
