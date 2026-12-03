# KI-BC-004 — A declined card gives no message

- **Severity:** Medium
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Geidea card form > after 3-D Secure
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-22, Buyer "MILTON BUYERS DUBAI"
- **Related manual test cases:** TC-VAL-008
- **Automated scripts (tagged @known-defect):** `BC-S4-DECLINE-01-DECLINED-TEST-EXPIRY-IS-NOT-SAVED.spec.ts`

## Steps to reproduce
Enter the decline test expiry (05/39), complete 3-D Secure with (Y).

## Expected result
The Buyer is told the card was declined ("Transaction declined - please contact your bank!").

## Actual result
The card form simply shows again with no message; no card is saved.

## Impact
The Buyer does not know whether to retry or use another card.

## What the run recorded
- BC-S4-DECLINE-01: the user is told why the card was not saved

## Evidence
Screenshot taken by the run at the point of failure (BC-S4-DECLINE-01): `evidence/KI-BC-004-s4-decline-01-declined-test-expiry-is-not-saved.png`

![KI-BC-004](evidence/KI-BC-004-s4-decline-01-declined-test-expiry-is-not-saved.png)
