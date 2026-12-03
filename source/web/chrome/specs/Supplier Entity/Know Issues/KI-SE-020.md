# KI-SE-020 — A lost connection on Save and Proceed gives an empty message box

- Severity: Medium
- Area: Wizard > all steps
- Status: Open (captured only; not raised with the development team, owner decision 2026-10-13)
- Environment: UAT, Chrome, Supplier PRODUBAI AIRLINES - Dubai, 2026-10-14
- Scripts (tagged `@known-defect`, they assert the correct behaviour and fail until fixed):
  - `SE-WIZ-SAVE-03-NETWORK-FAILURE-SHOWS-A-MESSAGE`

## What happens
When the save request cannot reach the server a message box opens with only an OK button and no text. (A server error such as HTTP 500 or 400 does show its text.)

## What should happen
A message such as "Could not connect, please try again".

## Evidence
Screenshot taken by the run: `evidence/KI-SE-020-wiz-save-03-network-failure-shows-a-message.png`.

## Notes
UI gap review. Failure simulated locally.
