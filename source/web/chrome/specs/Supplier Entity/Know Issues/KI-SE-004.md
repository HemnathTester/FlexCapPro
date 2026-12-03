# KI-SE-004 — A document that cannot be loaded gives the user no message

- **Severity:** Low
- **Status:** Open (captured only; not raised with the dev team yet)
- **Area:** Entity page > card > Uploaded Documents
- **Environment:** UAT (https://uat.freightpay.flexcappro.com), Chrome, found 2026-10-13, Supplier "PRODUBAI AIRLINES - Dubai"
- **Related manual test case:** TC_ENT_CARD_09
- **Automated script:** `SE-ENT-CARD-09-BROKEN-DOCUMENT-SHOWS-GRACEFUL-ERROR.spec.ts` (tagged @known-defect)

## Steps to reproduce
1. Open Entity and expand the first card.
2. Make the document request fail: the script answers `GET /auth/business/business-docs/<id>` with 404 `{"message":"File not found"}` (a broken file cannot be created in UAT).
3. Click "Commercial_License_Proof.pdf".

## Expected result
A clear message such as "File not found" (toast or pop-up); the page keeps working.

## Actual result
The page keeps working (no uncaught error, no raw technical text, still on /entity) but nothing is shown at all: no message, no toast. The click silently does nothing.

## Impact
The user does not know the document failed to open and may click repeatedly.

## Evidence
Screenshot taken by the run at the point of failure: `evidence/KI-SE-004-ent-card-broken-document-graceful-error.png`

![KI-SE-004](evidence/KI-SE-004-ent-card-broken-document-graceful-error.png)
