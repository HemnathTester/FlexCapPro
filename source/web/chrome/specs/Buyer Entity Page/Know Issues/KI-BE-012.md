# KI-BE-012 — A lost network connection while saving a wizard step shows no readable message

- **Severity:** Medium
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Onboarding wizard > save
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-22, Buyer "MILTON BUYERS DUBAI" (one entity)
- **Automated scripts (tagged @known-defect):** `BE-WIZ-SAVE-03-NETWORK-FAILURE-SHOWS-A-MESSAGE.spec.ts`

## Steps to reproduce
Go offline and press Save and Proceed.

## Expected result
A readable message says the connection was lost and the data stays.

## Actual result
No readable message.

## Impact
Same defect as KI-SE (the Supplier wizard).

## What the run recorded
- BE-WIZ-SAVE-03-NETWORK-FAILURE-SHOWS-A-MESSAGE: a readable message for a lost connection

## Evidence
Screenshot taken by the run at the point of failure (BE-WIZ-SAVE-03-NETWORK-FAILURE-SHOWS-A-MESSAGE): `evidence/KI-BE-012-wiz-save-03-network-failure-shows-a-message.png`

![KI-BE-012](evidence/KI-BE-012-wiz-save-03-network-failure-shows-a-message.png)
