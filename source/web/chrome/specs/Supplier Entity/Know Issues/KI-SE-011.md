# KI-SE-011 — Admin Email ID has no length limit

- Severity: Low
- Area: Wizard > Account Admin
- Status: Open (captured only; not raised with the development team, owner decision 2026-10-13)
- Environment: UAT, Chrome, Supplier PRODUBAI AIRLINES - Dubai, 2026-10-14
- Scripts (tagged `@known-defect`, they assert the correct behaviour and fail until fixed):
  - `SE-WIZ-ADMIN-MAIL-04-OVERLONG-ADMIN-EMAIL-REJECTED`

## What happens
An address of 257 characters is accepted with no message.

## What should happen
Cut or rejected above 254 characters. Limit to be confirmed with the BA.

## Evidence
No screenshot kept (found in an earlier pass); re-run the script to capture one.

## Notes
First live-UI review.
