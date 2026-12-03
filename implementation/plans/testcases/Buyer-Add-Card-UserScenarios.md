# Buyer Add Card Page — End-to-End User Scenarios

Plain-language journeys for a reviewer who has no scripts open. Each approach names the automated scenarios that cover it (IDs in `Buyer-Add-Card-TestCases.md`).
Everything starts the same way: the Buyer signs in with email and password, types the one-time code and lands on the Dashboard.
These journeys use ONE real Geidea test card (Mastercard 5123 4500 0000 0008, expiry 01/39, CVV 100, name "Test card"); it stays saved at the end.

## Approach 1 — "Why does the Dashboard ask me for a card?"
On the Dashboard a banner says a penny transaction is needed to enable bulk payments and offers VIEW CARD DETAILS. The Buyer presses it and lands on Payment Methods.
Covered by: BC-S2-E2E-01.

## Approach 2 — "What do I need to know before adding a card?"
Payment Methods explains the penny transaction (about 1 AED, refunded within 24 hours), the rounding disclaimer, the foreign-currency option and that the CVV is never stored. With no card the right-hand panel says "No card has been saved." (it also says so while loading and when the list fails: KI-BC-006).
Covered by: BC-S2-API-01, BC-S2-API-02, BC-S2-EMPTY-01, BC-S2-INFO-01, BC-S2-INFO-02.

## Approach 3 — "I want to add my card" (the happy path)
The Buyer picks AED (only AED is offered: KI-BC-003), presses Proceed to Verification and the bank-style card form opens. They type the number, expiry, CVV and name and press Save card. A bank screen asks to confirm; they choose "successful". "Card Saved Successfully" appears, counts down 15 seconds and offers "Go to Merchant Website". Back on Payment Methods the card is listed with its brand, masked number, bank and currency, and is marked Primary.
Covered by: BC-S3-FORM-01, BC-S3-FORM-04, BC-S5-ADD-01, BC-S5-ADD-03, BC-S6-SAVED-01, BC-S6-SAVED-02, BC-S6-SAVED-03.

## Approach 4 — "I typed something wrong"
Numbers are grouped as they are typed, expiry becomes MM/YY, CVV keeps digits only. An incomplete or wrong number, a past or impossible expiry, a short CVV and a name with digits or symbols block the Save card button with a message. Empty fields block it silently (KI-BC-001).
Covered by: BC-S3-FORM-05, BC-S3-FORM-06, BC-S3-VAL-CVV, BC-S3-VAL-CVV, BC-S3-VAL-EXPIRY, BC-S3-VAL-EXPIRY, BC-S3-VAL-EXPIRY, BC-S3-VAL-NAME, BC-S3-VAL-NAME, BC-S3-VAL-NAME, BC-S3-VAL-NUMBER, BC-S3-VAL-NUMBER, BC-S3-VAL-NUMBER.

## Approach 5 — "The bank said no" (failed or cancelled verification)
If the bank result is "not authenticated" or "not available" no card is saved. A declined card returns to the form with no message (KI-BC-004). On the verification screen "click here to go back and retry" asks "This will cancel your payment transaction... Are you sure?": Yes returns to the card form, No keeps the verification.
Covered by: BC-S4-3DS-01, BC-S4-3DS-02, BC-S4-DECLINE-01, BC-S4-GW-01, BC-S4-GW-02, BC-S4-GW-03, BC-S4-GW-04, BC-S4-GW-05, BC-S4-GW-06, BC-S4-RETRY-01, BC-S4-RETRY-02 and Cancel on the card form (BC-S3-FORM-02).

## Approach 6 — "I want to remove my card"
The delete icon asks "Are you sure? You want to delete the card" with Yes, do it! and Cancel; Cancel (or Esc) keeps the card, Yes removes it at once and the panel says "No card has been saved." If the server refuses the delete the card stays and the Buyer is told.
Covered by: BC-S1-DEL-01, BC-S1-DEL-02, BC-S1-DEL-03, BC-S1-DEL-04, BC-S6-A11Y-01, BC-S6-DELETE-01.

## Approach 7 — "Can I add the same card twice?"
Today yes, and every copy is Primary (known defect KI-BC-005).
Covered by: BC-S5-ADD-02, BC-S5-ADD-03.

## Not covered (blocked)
Gateway failure values (expired, timeout, unspecified, unknown, CVV not processed, CVV no match), an Amex card, a second card in another currency and the brand-icon highlight: see the Not Executed folder and OQ-BC-1..4.
