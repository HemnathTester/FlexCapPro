# KI-SE-031 — Incomplete Compliance declarations are blocked without saying what is missing

- **Severity:** Medium
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Onboarding wizard > Compliance
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, confirmed 2026-10-22, Supplier "PRODUBAI AIRLINES - Dubai"
- **Automated scripts (tagged @known-defect):** `SE-WIZ-COMP-02-INCOMPLETE-DECLARATIONS-BLOCKED.spec.ts`

## Steps to reproduce
Leave some compliance declarations unanswered and press Save and Proceed.

## Expected result
A message says which declaration is missing.

## Actual result
The step is blocked but nothing says why.

## Impact
The Supplier cannot tell which answer is missing.

## What the run recorded
- SE-WIZ-COMP-02: a message says what is missing

## Evidence
Screenshot taken by the run at the point of failure (SE-WIZ-COMP-02): `evidence/KI-SE-031-wiz-comp-02-incomplete-declarations-blocked.png`

![KI-SE-031](evidence/KI-SE-031-wiz-comp-02-incomplete-declarations-blocked.png)
