# KI-AS-015 — Spaces typed around the Country are sent to the server

- **Severity:** Low
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Add New Supplier pop-up > Country
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, Buyer MILTON BUYERS DUBAI, found 2026-10-21
- **Related manual test case:** extra
- **Automated script:** `AS-ADD-12-SPACES-AROUND-EMAIL-AND-COUNTRY-ARE-TRIMMED.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Type "  United Arab Emirates  " in Country with valid other fields (request answered locally).

## Expected result
The value is trimmed (the Email already is).

## Actual result
The request carries the Country with the spaces.

## Impact
The server may refuse a valid country because of spaces.

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-AS-015-add-12-spaces-around-email-and-country-are-trimmed.png`

![KI-AS-015](evidence/KI-AS-015-add-12-spaces-around-email-and-country-are-trimmed.png)
