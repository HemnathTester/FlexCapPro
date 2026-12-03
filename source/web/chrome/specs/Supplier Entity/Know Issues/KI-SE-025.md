# KI-SE-025 — Website Address accepts any text

- Severity: Medium
- Area: Wizard > Business Info
- Status: Open (captured only; not raised with the development team, owner decision 2026-10-13)
- Environment: UAT, Chrome, Supplier PRODUBAI AIRLINES - Dubai, 2026-10-14
- Scripts (tagged `@known-defect`, they assert the correct behaviour and fail until fixed):
  - `SE-WIZ-BIZ-WEB-06-WEBSITE-ADDRESS-WITH-A-SPACE-REJECTED`
  - `SE-WIZ-BIZ-WEB-07-NON-WEB-ADDRESS-REJECTED`

## What happens
"www.ac me.com", "ftp://acme.com" and plain words such as "acme" all complete the step.

## What should happen
A web address is required (http, https or www form, no spaces). See also the manual case TC_BIZ_WEB_03.

## Evidence
Screenshot taken by the run: `evidence/KI-SE-025-wiz-biz-web-06-website-address-with-a-space-rejected.png`.

## Notes
UI gap review.
