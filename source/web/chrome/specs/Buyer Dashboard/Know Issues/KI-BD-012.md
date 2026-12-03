# KI-BD-012 — With no connected suppliers the Suppliers page stays on its loading skeleton and shows no empty-state message

- **Severity:** Medium
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Suppliers page
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-21/22, Buyer "MILTON BUYERS DUBAI"
- **Related manual test cases:** TC_SUP_NAV_02
- **Automated scripts (tagged @known-defect):** `BD-SUP-02-NO-CONNECTED-SUPPLIERS-SHOWS-AN-EMPTY-STATE.spec.ts`

## Steps to reproduce
Answer the client summary request with an empty list (local) and open Suppliers.

## Expected result
An empty-state message with an Add Supplier button.

## Actual result
Four zero tiles, a grey loading bar and no message.

## Impact
A new Buyer sees a page that looks stuck.

## What the run recorded
- BD-SUP-02: expect(locator).toBeVisible() failed | Locator: getByText(/haven.t added or mapped any suppliers yet/i)

## Evidence
Screenshot taken by the run at the point of failure (BD-SUP-02): `evidence/KI-BD-012-sup-02-no-connected-suppliers-shows-an-empty-state.png`

![KI-BD-012](evidence/KI-BD-012-sup-02-no-connected-suppliers-shows-an-empty-state.png)
