# KI-BD-003 — "Click to add a card & complete setup" does nothing

- **Severity:** Medium
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Dashboard > verification banner
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-21/22, Buyer "MILTON BUYERS DUBAI"
- **Related manual test cases:** TC_BDASH_BANNER_02
- **Automated scripts (tagged @known-defect):** `BD-BAN-02-ADD-A-CARD-LINK-OPENS-THE-CARD-SETUP.spec.ts`

## Steps to reproduce
Click the text "Click to add a card & complete setup" under VIEW CARD DETAILS.

## Expected result
The card setup opens (as VIEW CARD DETAILS does).

## Actual result
Nothing opens: no dialog, no new page and no new address.

## Impact
Only the VIEW CARD DETAILS button leads to the card page.

## What the run recorded
- BD-BAN-02: a card setup flow opens (dialog, new page or new address) | expect(received).toBe(expected) // Object.is equality

## Evidence
Screenshot taken by the run at the point of failure (BD-BAN-02): `evidence/KI-BD-003-ban-02-add-a-card-link-opens-the-card-setup.png`

![KI-BD-003](evidence/KI-BD-003-ban-02-add-a-card-link-opens-the-card-setup.png)
