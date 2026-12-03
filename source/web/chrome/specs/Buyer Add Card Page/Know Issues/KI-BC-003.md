# KI-BC-003 — Only AED is offered in Add New Card (the manual expects AED, USD and KWD)

- **Severity:** Medium
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Add New Card > currency
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-22, Buyer "MILTON BUYERS DUBAI"
- **Related manual test cases:** TC-FUNC-003
- **Automated scripts (tagged @known-defect):** `BC-S2-CUR-01-CURRENCY-LIST-HAS-AED-USD-KWD.spec.ts`

## Steps to reproduce
Open Payment Methods and read the currency list under Add New Card.

## Expected result
AED, USD and KWD can be selected (manual TC-FUNC-003).

## Actual result
Only "AED United Arab Emirates Dirham" is listed.

## Impact
A Buyer cannot add a card for another currency, so foreign-currency invoices cannot be set up here. Confirm with the BA whether the list depends on the account (OQ-BC-1).

## What the run recorded
- BC-S2-CUR-01: USD United States Dollar

## Evidence
Screenshot taken by the run at the point of failure (BC-S2-CUR-01): `evidence/KI-BC-003-s2-cur-01-currency-list-has-aed-usd-kwd.png`

![KI-BC-003](evidence/KI-BC-003-s2-cur-01-currency-list-has-aed-usd-kwd.png)
