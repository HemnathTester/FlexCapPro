# KI-SE-019 — A Date of Birth in 1880 is accepted (no earliest date)

- Severity: Medium
- Area: Wizard > Stakeholder and Authorized Signatory
- Status: Open (captured only; not raised with the development team, owner decision 2026-10-13)
- Environment: UAT, Chrome, Supplier PRODUBAI AIRLINES - Dubai, 2026-10-14
- Scripts (tagged `@known-defect`, they assert the correct behaviour and fail until fixed):
  - `SE-WIZ-AS-DOB-05-IMPLAUSIBLE-OLD-DATE-OF-BIRTH-REJECTED`
  - `SE-WIZ-SH-DOB-05-IMPLAUSIBLE-OLD-DATE-OF-BIRTH-REJECTED`

## What happens
The date box has a latest date (today) but no earliest one; 1880-01-01 completes the step / adds the stakeholder.

## What should happen
An implausible age is rejected. The exact limit is to be confirmed with the BA.

## Evidence
Screenshot taken by the run: `evidence/KI-SE-019-wiz-as-dob-05-implausible-old-date-of-birth-rejected.png`.

## Notes
UI gap review.
