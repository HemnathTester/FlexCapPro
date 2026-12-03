# KI-BD-001 — Aging Interval accepts 0 and keeps it in the box

- **Severity:** Low
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Dashboard > Invoice Aging
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-21/22, Buyer "MILTON BUYERS DUBAI"
- **Related manual test cases:** TC_BAGE_INTERVAL_03
- **Automated scripts (tagged @known-defect):** `BD-AGE-03-ZERO-OR-NEGATIVE-INTERVAL-IS-REJECTED.spec.ts`

## Steps to reproduce
Type 0 (or -10) into "Aging Interval in Days" and press Enter.

## Expected result
A zero or negative interval is refused or corrected (a minus sign is already removed).

## Actual result
The box keeps 0 and the service is asked for buckets of 0 days.

## Impact
A meaningless chart request.

## What the run recorded
- BD-AGE-03: the box does not keep 0 | expect(received).not.toBe(expected) // Object.is equality

## Evidence
Screenshot taken by the run at the point of failure (BD-AGE-03): `evidence/KI-BD-001-age-03-zero-or-negative-interval-is-rejected.png`

![KI-BD-001](evidence/KI-BD-001-age-03-zero-or-negative-interval-is-rejected.png)
