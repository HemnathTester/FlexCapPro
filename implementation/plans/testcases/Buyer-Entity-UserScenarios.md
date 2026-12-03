# Buyer Entity Page — End-to-End User Scenarios

Plain-language journeys for a reviewer who has no scripts open. Each approach names the automated scenarios that cover it (IDs in `Buyer-Entity-TestCases.md`).
Everything starts the same way: the Buyer signs in with email and password, types the one-time code, lands on the Dashboard and opens **Entity** in the left menu.
Nothing in these journeys creates a real entity: the "Add New Entity" pop-up only keeps the answers in the browser, and the wizard saves are answered locally.

## Approach 1 — "Which of my businesses are registered, and are they approved?" (the Entity page)
The buyer opens Entity. At the top three tiles count the businesses (Total, Approved and Pending KYC). Below, the business is a card with its name and a green APPROVED label.
Covered by: BE-ENT-CARD-02-BADGE-MATCHES-ACTUAL-STATUS, BE-ENT-NAV-01-ENTITY-MENU-IS-ACTIVE, BE-ENT-STATS-01-SUMMARY-TILES-MATCH-CARDS, BE-ENT-STATS-02-ZERO-ENTITIES-STATS-BAR-STABLE.

## Approach 2 — "Is everything about this business correct?" (reading the card)
The buyer opens the card and reads it: Basic Information, Verification Status (KYC Verified), Contact Information with the two verifiers, Stakeholders, Connected Suppliers and Uploaded Documents. Licence number, mobile, date of birth and ID number are masked and can be shown with the eye icon.
Covered by: BE-ENT-CARD-01-CARD-SHOWS-ALL-SECTIONS, BE-ENT-CARD-02-BADGE-MATCHES-ACTUAL-STATUS, BE-ENT-CARD-03-BASIC-INFO-FIELDS-COMPLETE, BE-ENT-CARD-04-VERIFICATION-STATUS-AND-CONTACTS, BE-ENT-CARD-05-STAKEHOLDERS-FIELDS-AND-SHARES, BE-ENT-CARD-06-CONNECTED-BUYERS-COUNT-AND-SEE-ALL, BE-ENT-CARD-08-UPLOADED-DOCUMENTS-LISTED-AND-OPEN, BE-ENT-EYE-02-EVERY-MASKED-VALUE-CAN-BE-REVEALED.

## Approach 3 — "Let me look at the documents we uploaded"
At the bottom the buyer sees the Commercial License Proof and the Articles of Association and clicks one; it opens or downloads. A broken link should say "File not found" (known defect).
Covered by: BE-ENT-CARD-08, BE-ENT-CARD-09.

## Approach 4 — "I want to add another business" (the Add New Entity pop-up)
The buyer presses Add Entity. A small window asks for Business Name, Address and City, shows the currency and the type (Buyer or Supplier). Empty or too-long values are refused with a message and Add Entity stays disabled until the form is valid.
Covered by: BE-ADDENT-A11Y-01-POPUP-IS-A-MODAL-DIALOG, BE-ADDENT-ADDR-01-VALID-ADDRESS-ACCEPTED, BE-ADDENT-ADDR-02-EMPTY-ADDRESS-REJECTED, BE-ADDENT-ADDR-03-ADDRESS-100-CHARACTER-LIMIT, BE-ADDENT-ADDR-04-LEADING-SPACES-BLOCKED-IN-ADDRESS, BE-ADDENT-ADDR-05-WHITESPACE-ONLY-ADDRESS-REJECTED, BE-ADDENT-CANCEL-01-CLOSE-CREATES-NO-ENTITY, BE-ADDENT-CITY-01-VALID-CITY-ACCEPTED and the other BE-ADDENT scripts.

## Approach 5 — "I pressed Add Entity, now what?"
After a valid Add Entity the buyer expects to stay on the list and see the new entity. Instead the app opens the "Welcome to AmpliFi! Let's get started" onboarding wizard with the typed Business Name, Address and City filled in (known defect KI-BE-010).
Covered by: BE-ENT-DEFECT-01..04.

## Approach 6 — "Fill in the onboarding details" (the wizard)
The buyer walks the nine steps: Business Info, Commercial License, Articles of Association, Stakeholder Details, Authorized Signatory, Account Admin, Payment file, Compliance and Review & Submit. Each field is checked for valid, empty, wrong and over-long values; each upload is checked for a clean file, a virus, a wrong format, a file that is too large and a corrupt file; Previous keeps the data and a refresh keeps the pop-up values.
Covered by: the 223 BE-WIZ scripts, in particular BE-WIZ-STEP-01/02/04/07, BE-WIZ-REVIEW-01/03/06 and the upload scripts (-U01..U09).

## Approach 7 — "The Buyer wizard is not the Supplier wizard"
There is no Bank Account step, the file step is "Payment file" (CSV, optional) and the supplier-only Business Info fields do not exist.
Covered by: BE-WIZ-STEP-07, BE-WIZ-REVIEW-06, BE-WIZ-BIZ-ABSENT-01.
