# KI-SE-008 — Submitting Add New Entity as a Buyer opens nothing and adds no card

- Severity: High
- Area: Add New Entity
- Status: Open (captured only; not raised with the development team, owner decision 2026-10-13)
- Environment: UAT, Chrome, Supplier PRODUBAI AIRLINES - Dubai, 2026-10-14
- Scripts (tagged `@known-defect`, they assert the correct behaviour and fail until fixed):
  - `SE-ADDENT-TYPE-03-BUYER-SUBMIT-STARTS-ONBOARDING`

## What happens
With Business Type Buyer the draft is stored with businessRole BUYER and the pop-up closes, but no wizard opens and no card appears.

## What should happen
The onboarding wizard opens (as for a Supplier) or a card is added.

## Evidence
No screenshot kept (found in an earlier pass); re-run the script to capture one.

## Notes
First live-UI review. Related to KI-SE-005 and OQ-2.
