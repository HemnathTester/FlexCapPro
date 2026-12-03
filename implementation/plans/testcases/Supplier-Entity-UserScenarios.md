# Supplier Entity — End-to-End User Scenarios

Plain-language journeys for a reviewer who has no scripts open. Each approach names the automated scenarios that cover it (IDs in `Supplier-Entity-TestCases.md`).
Everything starts the same way: the Supplier signs in with email and password, types the one-time code, picks their business entity, confirms the change, lands on the Dashboard and opens **Entity** in the left menu.
Nothing in these journeys creates a real entity: the "Add New Entity" pop-up only keeps the answers in the browser until a wizard step is saved, and the tests never save one.

## Approach 1 — "Which of my businesses are registered, and are they approved?" (the Entity page)
The supplier opens Entity. At the top three tiles count their businesses: Total Businesses (3), Approved (2) and Pending PSP. Below, each business is a card with its name and a green APPROVED label; a business that also acts as a BPSP supplier carries a second label. The Entity item in the left menu is highlighted. Today the third business (still waiting for KYC) has no label at all, and the Pending PSP tile says 2 although only one business is waiting for the PSP.
Covered by: SE-ENT-NAV-01-ENTITY-MENU-IS-ACTIVE, SE-ENT-STATS-01-SUMMARY-TILES-MATCH-CARDS (known defect), SE-ENT-CARD-02-BADGE-MATCHES-ACTUAL-STATUS (known defect), SE-ENT-MULTI-01-CARDS-ARE-INDEPENDENT.

## Approach 2 — "Is everything about this business correct?" (reading a card)
The supplier opens the first card and reads it top to bottom: Basic Information (licence number, mobile, location, address, currency, created and updated dates), Verification Status (PSP and KYC both YES), Contact Information (the two verifiers with e-mail and the day they were assigned), Stakeholders (name, date of birth, nationality, residency, share, ID type and number; the shares never add up to more than 100%), Connected Buyers (up to three buyers and a SEE ALL button that opens the Buyers page) and three bank accounts, one marked PRIMARY, with masked numbers. The second and third cards show their own data; nothing from one card leaks into another. Today the Customer ID of the first business is blank.
Covered by: SE-ENT-CARD-01-CARD-SHOWS-ALL-SECTIONS, SE-ENT-CARD-03-BASIC-INFO-FIELDS-COMPLETE (known defect), SE-ENT-CARD-04-VERIFICATION-STATUS-AND-CONTACTS, SE-ENT-CARD-05-STAKEHOLDERS-FIELDS-AND-SHARES, SE-ENT-CARD-06-CONNECTED-BUYERS-COUNT-AND-SEE-ALL, SE-ENT-CARD-07-BANK-ACCOUNTS-COMPLETE, SE-ENT-MULTI-01-CARDS-ARE-INDEPENDENT.

## Approach 3 — "Let me look at the documents we uploaded"
At the bottom of the card the supplier sees five uploaded documents (logo, commercial licence, articles of association, invoice template, invoice CSV template). They click the licence and it opens or downloads. If a file has gone missing on the server, the supplier should get a clear "File not found" message and the page should carry on working. Today the page carries on working but says nothing: the click just does nothing.
Covered by: SE-ENT-CARD-08-UPLOADED-DOCUMENTS-LISTED-AND-OPEN, SE-ENT-CARD-09-BROKEN-DOCUMENT-SHOWS-GRACEFUL-ERROR (known defect).

## Approach 4 — "I want to add another business" (the Add New Entity pop-up)
The supplier presses Add Entity (top right, or in the left menu). A small window asks for Business Name, Address and City, shows the currency (AED already chosen, so it cannot be left empty) and a Buyer / Supplier choice. The Add Entity button stays grey until everything is valid. If they leave Business Name, Address or City empty, the window says "Business Name is required", "Address is required." or "City is required." and will not continue. If they close the window with the cross or Esc, nothing is created. If they type a name that already exists, or a piece of script code, the app handles it calmly: no crash, no technical error text, and the code is never run. The e-mail field that the manual list mentions is not on the screen (the two e-mail cases wait for the owner's answer).
Covered by: SE-ADDENT-OPEN-01-MODAL-OPENS-WITH-FIELDS, SE-ADDENT-NAME-01-VALID-BUSINESS-NAME-ACCEPTED, SE-ADDENT-NAME-02-EMPTY-BUSINESS-NAME-REJECTED, SE-ADDENT-ADDR-01-VALID-ADDRESS-ACCEPTED, SE-ADDENT-ADDR-02-EMPTY-ADDRESS-REJECTED, SE-ADDENT-CITY-01-VALID-CITY-ACCEPTED, SE-ADDENT-CITY-02-EMPTY-CITY-REJECTED, SE-ADDENT-CUR-01-VALID-CURRENCY-SELECTED, SE-ADDENT-CUR-02-CURRENCY-ALWAYS-SELECTED, SE-ADDENT-CANCEL-01-CLOSE-CREATES-NO-ENTITY, SE-ADDENT-DUP-01-DUPLICATE-BUSINESS-NAME-HANDLED, SE-ADDENT-INJ-01-SCRIPT-IN-BUSINESS-NAME-INERT.

## Approach 5 — "I pressed Add Entity, now what?" (what happens after the pop-up)
After a valid Add Entity the supplier expects to stay on their list of businesses and see the new one appear. Instead the app opens the long "Welcome to AmpliFi! Let's get started" onboarding wizard, the screen a brand-new supplier sees. The name, address and city they typed are there (Address Line 2 is left empty, Country is United Arab Emirates). On the left, only the first step, Business Info, is highlighted and the later steps look pending. The fields are laid out without overlapping. If the supplier walks away at this point, no half-finished business appears on the Entity page and the three tiles stay as they were.
Covered by: SE-ENT-DEFECT-01-SUBMIT-ADDS-ENTITY-ON-LIST (known defect), SE-ENT-DEFECT-02-ENTERED-DATA-CARRIED-INTO-WIZARD, SE-ENT-DEFECT-03-STEPPER-SHOWS-ONE-CURRENT-STEP, SE-ENT-DEFECT-04-ABANDONED-DRAFT-LEAVES-NO-ENTITY, SE-ENT-DEFECT-05-WIZARD-BUSINESS-INFO-NO-OVERLAP.

## Approach 6 — "A brand-new account with no business yet" (blocked)
A supplier who has not registered any business opens Entity and should see "No Entities found" with an Add Entity button, and the three tiles should show zeros without errors. This cannot be tested yet: the only test account has three businesses and businesses cannot be deleted.
Covered by: SE-ENT-EMPTY-01-NO-ENTITIES-EMPTY-STATE (blocked), SE-ENT-STATS-02-ZERO-ENTITIES-STATS-BAR-STABLE (blocked).

## Approach 7 — "Filling in the Add Entity pages, step by step" (the onboarding wizard of a new entity)
A supplier who adds a business walks through Business Info, Commercial License, Articles of Association, Stakeholder Details, Authorized Signatory Details, Bank Account Details, Account Admin, Invoice Templates, Compliance and Review & Submit. At every box they can type something good (accepted), leave it empty (told it is required), type rubbish (told it is wrong), type too much (cut at the limit), type only spaces (treated as empty), or paste something awkward. Every file box accepts a clean file, refuses a wrong format, a too-big file, a virus and a damaged file, can be replaced by another file and can be cleared with the x. Nothing is saved: the save and the virus scan are answered locally.
Covered by: the SE-WIZ-* scripts (369), grouped by step in the test-case document.

## Approach 8 — "Something goes wrong while saving"
The supplier clicks Save and Proceed and the server fails, refuses the data with a reason (for example a licence number already in use), the connection drops, the session has expired or they click twice. They must always be told what happened in words, keep what they typed and never create two records. These answers are simulated on the screen, so nothing is created.
Covered by: SE-WIZ-SAVE-01..05 (a lost connection currently shows an empty message box: KI-SE-020), SE-ENT-API-01, SE-ENT-SESSION-01.

## Approach 9 — "Odd but real data on the Entity page"
A business with a very long name, a name with symbols, twelve businesses, or a business that has no bank accounts, stakeholders or documents yet. The page must stay tidy, never show "undefined", and never run text as code.
Covered by: SE-ENT-MOCK-01..04, SE-ENT-HDR-01.

## Approach 10 — "A careful tester reads the screen"
Labels, the * on mandatory boxes, the length limit of every box, the pop-up being a real modal, and keyboard use (Tab, Enter, Esc).
Covered by: SE-WIZ-UI-BIZ-01, -SH-01, -AS-01, -BANK-01, -ADMIN-01, SE-ADDENT-UI-01, SE-ADDENT-A11Y-01, SE-ADDENT-KEY-01/02.
