# KI-IAN-007 — Amounts in older notifications are not formatted like the newer ones (AED 1000.0, AED 10, AED 10000.00)

- **Severity:** Low
- **Status:** Open (captured only; not raised with the dev team yet, standing owner decision)
- **Area:** Notification text
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-11-04, Buyer "MILTON BUYERS DUBAI" / Supplier "PRODUBAI AIRLINES"
- **Related manual test case:** TC_IAN_062
- **Automated script:** `IAN-DATA-27-OLDER-AMOUNTS-ARE-WRITTEN-IN-THE-SAME-FORMAT.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Open the bell on the Buyer or Supplier and read the amounts in notifications from before 31 Oct 2026.

## Expected result
Every amount reads like "AED 2,625.00" (thousands separator, two decimals).

## Actual result
Older messages show "AED 10", "AED 5", "AED 1020", "AED 10000.00", "AED 940505.36", "AED 10500.00". Notifications from 31 Oct 2026 onwards are correct (script IAN-DATA-26 passes).

## Impact
Cosmetic and inconsistent; a large amount without separators is hard to read.

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-IAN-007-ian-data-27-older-amounts-are-written-in-the-same-format.png`

![KI-IAN-007](evidence/KI-IAN-007-ian-data-27-older-amounts-are-written-in-the-same-format.png)
