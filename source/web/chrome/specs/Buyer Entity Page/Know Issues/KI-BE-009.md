# KI-BE-009 — Add New Entity pop-up: blank, one-character, numeric names and trailing spaces are accepted as they are

- **Severity:** Medium
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Add New Entity pop-up
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-22, Buyer "MILTON BUYERS DUBAI" (one entity)
- **Automated scripts (tagged @known-defect):** `BE-ADDENT-ADDR-05-WHITESPACE-ONLY-ADDRESS-REJECTED.spec.ts`, `BE-ADDENT-CITY-05-WHITESPACE-ONLY-CITY-REJECTED.spec.ts`, `BE-ADDENT-CITY-06-CITY-KEPT-AS-TYPED-IN-WIZARD.spec.ts`, `BE-ADDENT-NAME-05-WHITESPACE-ONLY-BUSINESS-NAME-REJECTED.spec.ts`, `BE-ADDENT-NAME-07-SHORT-NAME-MESSAGE-EXPLAINS-MINIMUM-LENGTH.spec.ts`, `BE-ADDENT-NAME-08-NUMBERS-OR-SYMBOLS-ONLY-NAME-REJECTED.spec.ts`, `BE-ADDENT-NAME-09-TRAILING-SPACE-TRIMMED-IN-WIZARD.spec.ts`

## Steps to reproduce
Type spaces only, "A", "12345" or "Name " into Business Name / Address / City.

## Expected result
Blank values are refused like empty ones, the minimum-length message says what is wrong, numeric-only names are refused and trailing spaces are trimmed.

## Actual result
The pop-up accepts them or shows a misleading message.

## Impact
Same defect as KI-SE (the Supplier pop-up).

## What the run recorded
- BE-ADDENT-ADDR-05-WHITESPACE-ONLY-ADDRESS-REJECTED: a "required" message is shown for the blank Address
- BE-ADDENT-CITY-05-WHITESPACE-ONLY-CITY-REJECTED: a "required" message is shown for the blank City
- BE-ADDENT-CITY-06-CITY-KEPT-AS-TYPED-IN-WIZARD: the wizard shows the City exactly as it was typed
- BE-ADDENT-NAME-05-WHITESPACE-ONLY-BUSINESS-NAME-REJECTED: a "required" message is shown for the blank Business Name
- BE-ADDENT-NAME-07-SHORT-NAME-MESSAGE-EXPLAINS-MINIMUM-LENGTH: the message must not claim the field is empty
- BE-ADDENT-NAME-08-NUMBERS-OR-SYMBOLS-ONLY-NAME-REJECTED: "12345" is not a business name
- BE-ADDENT-NAME-09-TRAILING-SPACE-TRIMMED-IN-WIZARD: no trailing space

## Evidence
Screenshot taken by the run at the point of failure (BE-ADDENT-ADDR-05-WHITESPACE-ONLY-ADDRESS-REJECTED): `evidence/KI-BE-009-addent-addr-05-whitespace-only-address-rejected.png`

![KI-BE-009](evidence/KI-BE-009-addent-addr-05-whitespace-only-address-rejected.png)
