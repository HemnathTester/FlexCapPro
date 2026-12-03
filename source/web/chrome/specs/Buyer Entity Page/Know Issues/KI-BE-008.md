# KI-BE-008 — Profile completion percentage does not rise at the Payment file step (stays at 60%)

- **Severity:** Low
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Onboarding wizard > stepper
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-22, Buyer "MILTON BUYERS DUBAI" (one entity)
- **Automated scripts (tagged @known-defect):** `BE-WIZ-STEP-01-PERCENTAGE-INCREASES.spec.ts`

## Steps to reproduce
Complete the steps one by one and read the percentage: 10, 20, 30, 45, 60, 60, 70, 100.

## Expected result
Every completed step raises the percentage.

## Actual result
Account Admin and Payment file both show 60%.

## Impact
Step 1 shows no percentage at all.

## What the run recorded
- BE-WIZ-STEP-01-PERCENTAGE-INCREASES: step 6 is higher than step 5 (10, 20, 30, 45, 60, 60, 70, 100)

## Evidence
Screenshot taken by the run at the point of failure (BE-WIZ-STEP-01-PERCENTAGE-INCREASES): `evidence/KI-BE-008-wiz-step-01-percentage-increases.png`

![KI-BE-008](evidence/KI-BE-008-wiz-step-01-percentage-increases.png)
