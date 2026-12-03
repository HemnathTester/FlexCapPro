# KI-SE-030 — The profile completion percentage does not rise at every step

- **Severity:** Low
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Onboarding wizard > stepper
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, confirmed 2026-10-22, Supplier "PRODUBAI AIRLINES - Dubai"
- **Automated scripts (tagged @known-defect):** `SE-WIZ-STEP-01-PERCENTAGE-INCREASES.spec.ts`

## Steps to reproduce
Complete the steps one by one and read the percentage.

## Expected result
Every completed step raises the percentage.

## Actual result
Two steps show the same percentage (and the first step shows none).

## Impact
Same defect as KI-BE-008.

## What the run recorded
- SE-WIZ-STEP-01: a percentage is shown at every step (NaN, 10, 20, 30, 40, 50, 60, 60, 70, 100)

## Evidence
Screenshot taken by the run at the point of failure (SE-WIZ-STEP-01): `evidence/KI-SE-030-wiz-step-01-percentage-increases.png`

![KI-SE-030](evidence/KI-SE-030-wiz-step-01-percentage-increases.png)
