# KI-SE-018 — Authorized Signatory Email ID accepts an address without a domain extension (user@x)

- Severity: Medium
- Area: Wizard > Authorized Signatory
- Status: Open (captured only; not raised with the development team, owner decision 2026-10-13)
- Environment: UAT, Chrome, Supplier PRODUBAI AIRLINES - Dubai, 2026-10-14
- Scripts (tagged `@known-defect`, they assert the correct behaviour and fail until fixed):
  - `SE-WIZ-AS-EMAIL-04-EMAIL-WITHOUT-DOMAIN-EXTENSION-REJECTED`

## What happens
The step completes with "user@x". The Admin Email ID rejects the same text with "Invalid Email format."

## What should happen
Both e-mail boxes apply the same rule.

## Evidence
Screenshot taken by the run: `evidence/KI-SE-018-wiz-as-email-04-email-without-domain-extension-rejected.png`.

## Notes
UI gap review.
