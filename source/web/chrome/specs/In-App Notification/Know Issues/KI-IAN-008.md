# KI-IAN-008 — A due reminder for an overdue invoice says "is due in -30 day(s)"

- **Severity:** Low
- **Status:** Open (captured only; not raised with the dev team yet, standing owner decision)
- **Area:** Invoice due reminder
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-11-04, Buyer "MILTON BUYERS DUBAI" / Supplier "PRODUBAI AIRLINES"
- **Related manual test case:** TC_IAN_023
- **Automated script:** `IAN-DATA-28-REMINDER-NEVER-SAYS-A-NEGATIVE-NUMBER-OF-DAYS.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Sign in as the Buyer and look for the reminder of invoice INVO0011.

## Expected result
An overdue invoice is described as overdue ("overdue by 30 day(s)").

## Actual result
"MILTON BUYERS's invoice INVO0011 from PRODUBAI AIRLINES is due in -30 day(s): AED 10500.00. Due Date: 28 Jul 2026 | Threshold Date: 11 Aug 2026."

## Impact
A negative number of days reads like a mistake.

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-IAN-008-ian-data-28-reminder-never-says-a-negative-number-of-days.png`

![KI-IAN-008](evidence/KI-IAN-008-ian-data-28-reminder-never-says-a-negative-number-of-days.png)
