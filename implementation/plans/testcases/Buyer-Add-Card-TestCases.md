# Buyer Add Card Page — Test Cases

Module: **buyer-add-card** (Payment Methods: the Add New Card panel, the Geidea hosted card form with 3-D Secure, and the Saved Cards list with delete)
Criticality: **Critical** (the saved card pays the bulk invoices). Real card actions run on UAT with one Geidea test card.
Source of truth used: `knowledge/doc/Flexcap_Pro_Regression_Usermodule_Testcases 1.xlsx` tab "Buyer Add Card Page" (37 manual cases, all traced in the table at the end), live UAT screens captured 2026-10-22 (locator map: `locator-maps/Buyer-Add-Card-Elements.md`), and a page-level gap review (2026-10-22).
**Structure: one script per case** in `source/web/chrome/specs/Buyer Add Card Page/`. Many manual cases about one successful add (TC-FUNC-005/007/008/009/010, TC-VAL-004/012/014/018) are covered by one end-to-end script (BC-S5-ADD-01), so the manual count is higher than the script count in that area.

Current state of the module (2026-10-22): **54 scripts**: 45 run, **9 are NOT EXECUTED** (`Not Executed/`). Latest result of the 45 that run: **34 pass, 11 fail and every one of those is an `@known-defect` script** (KI-BC-001..006).
Run: `npm run test -- --product=chrome --module="Buyer Add Card Page"` with **`WORKERS=1`** (about 25 minutes; the scripts share the one saved card). Account: Buyer from `.env` (OTP 000000).
**Order matters and is built in:** S1 delete (needs a card, adds one if none), S2 page (no card), S3 form (opened, never saved), S4 gateway (nothing may be saved), S5 add (adds the test card and keeps it), S6 saved-card checks. Each script makes sure of its own starting state. The run ends with the test card saved.
**Standing rule (owner, 2026-10-22):** if a card is already saved, delete it and run the tests; once the test card is added do not delete it again.

Regression set: BC-S5-ADD-01, BC-S1-DEL-04, BC-S2-EMPTY-01, BC-S3-FORM-01, BC-S4-3DS-01, BC-S6-SAVED-01.

## Scripts

### TC-S1-DEL-01-DELETE-ASKS-FOR-CONFIRMATION — Pressing the delete icon of a saved card asks "Are you sure? You want to delete the card" with Yes, do it! and Cancel
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Add Card Page/BC-S1-DEL-01-DELETE-ASKS-FOR-CONFIRMATION.spec.ts`
- Notes: Manual: TC-FUNC-015.

### TC-S1-DEL-02-CONFIRMATION-NAMES-THE-CARD-ENDING — The delete confirmation names the card by its last four digits (card ending 0008)
- Priority: High
- Type: Positive
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Add Card Page/BC-S1-DEL-02-CONFIRMATION-NAMES-THE-CARD-ENDING.spec.ts`
- Notes: Manual: TC-FUNC-015. Known defect: The dialog only says "You want to delete the card" (no last four digits), so with several cards the user cannot tell which one is removed.

### TC-S1-DEL-03-CANCEL-KEEPS-THE-CARD — Dismissing the delete confirmation with Cancel leaves the saved card unchanged
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Add Card Page/BC-S1-DEL-03-CANCEL-KEEPS-THE-CARD.spec.ts`
- Notes: Manual: TC-FUNC-017.

### TC-S1-DEL-04-CONFIRM-REMOVES-THE-CARD — Confirming the deletion removes the card from Saved Cards at once and the list shows "No card has been saved."
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Add Card Page/BC-S1-DEL-04-CONFIRM-REMOVES-THE-CARD.spec.ts`
- Notes: Manual: TC-FUNC-016.

### TC-S2-API-01-FAILED-CARD-LIST-SHOWS-AN-ERROR-NOT-EMPTY-STATE — When the saved-cards list cannot be loaded the page shows an error, not "No card has been saved." (answered locally with a server error)
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Add Card Page/BC-S2-API-01-FAILED-CARD-LIST-SHOWS-AN-ERROR-NOT-EMPTY-STATE.spec.ts`
- Notes: Manual: extra. Known defect: When the saved-cards request fails the page says "No card has been saved." instead of an error, so a failure looks like an account with no cards.

### TC-S2-API-02-EMPTY-MESSAGE-IS-NOT-SHOWN-WHILE-CARDS-LOAD — While the saved cards are still loading the page does not say "No card has been saved." (the answer is delayed locally)
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Add Card Page/BC-S2-API-02-EMPTY-MESSAGE-IS-NOT-SHOWN-WHILE-CARDS-LOAD.spec.ts`
- Notes: Manual: extra. Known defect: While the saved cards are still loading the page says "No card has been saved." (it shows for a moment even when a card exists).

### TC-S2-CUR-01-CURRENCY-LIST-HAS-AED-USD-KWD — The Add New Card currency list offers AED, USD and KWD
- Priority: High
- Type: Positive
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Add Card Page/BC-S2-CUR-01-CURRENCY-LIST-HAS-AED-USD-KWD.spec.ts`
- Notes: Manual: TC-FUNC-003. Known defect: Only AED (United Arab Emirates Dirham) is offered for this Buyer; the manual case expects AED, USD and KWD. Confirm with the BA whether the list depends on the account.

### TC-S2-CUR-02-PROCEED-BLOCKED-WITHOUT-A-CURRENCY — Proceed to Verification stays disabled and "Selected: None" is shown until a currency is chosen
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Add Card Page/BC-S2-CUR-02-PROCEED-BLOCKED-WITHOUT-A-CURRENCY.spec.ts`
- Notes: Manual: TC-VAL-001.

### TC-S2-CUR-03-CHOOSING-AED-ENABLES-PROCEED — Choosing AED shows "Selected: AED" and enables Proceed to Verification (nothing is pressed)
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Add Card Page/BC-S2-CUR-03-CHOOSING-AED-ENABLES-PROCEED.spec.ts`
- Notes: Manual: extra.

### TC-S2-E2E-01-DASHBOARD-BANNER-LEADS-TO-PAYMENT-METHODS — From the Dashboard banner "To enable bulk payments, a penny transaction is required..." the Buyer presses VIEW CARD DETAILS and lands on Payment Methods
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Add Card Page/BC-S2-E2E-01-DASHBOARD-BANNER-LEADS-TO-PAYMENT-METHODS.spec.ts`
- Notes: Manual: extra (end to end).

### TC-S2-EMPTY-01-NO-CARD-MESSAGE-WHEN-NONE-SAVED — With no saved card the Saved Cards panel shows "No card has been saved."
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Add Card Page/BC-S2-EMPTY-01-NO-CARD-MESSAGE-WHEN-NONE-SAVED.spec.ts`
- Notes: Manual: TC-FUNC-004.

### TC-S2-INFO-01-BEFORE-YOU-ADD-A-CARD-NOTICE-IS-SHOWN — The "Before you add a card" notice explains the penny transaction, the rounding disclaimer and the foreign-currency option
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Add Card Page/BC-S2-INFO-01-BEFORE-YOU-ADD-A-CARD-NOTICE-IS-SHOWN.spec.ts`
- Notes: Manual: TC-FUNC-001.

### TC-S2-INFO-02-SECURITY-MESSAGE-IS-SHOWN-BEFORE-CAPTURE — The message "Your payment information is securely stored and encrypted. We do not store your CVV code." is shown on the page
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Add Card Page/BC-S2-INFO-02-SECURITY-MESSAGE-IS-SHOWN-BEFORE-CAPTURE.spec.ts`
- Notes: Manual: TC-FUNC-002.

### TC-S2-NAV-01-SIGNED-OUT-USER-IS-SENT-TO-SIGN-IN — Opening the Payment Methods address without being signed in sends the user to the sign-in page and shows no card data
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Add Card Page/BC-S2-NAV-01-SIGNED-OUT-USER-IS-SENT-TO-SIGN-IN.spec.ts`
- Notes: Manual: extra.

### TC-S2-RESP-01-PAGE-FITS-A-PHONE-SCREEN — At a phone width Payment Methods shows both panels without a sideways scroll
- Priority: Low
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Add Card Page/BC-S2-RESP-01-PAGE-FITS-A-PHONE-SCREEN.spec.ts`
- Notes: Manual: extra.

### TC-S3-FORM-01-PROCEED-OPENS-THE-GEIDEA-CARD-FORM — Proceed to Verification opens the Geidea "Add your card details" form with Card number, Expiry date, CVV, Name on card, Save card and Cancel
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Add Card Page/BC-S3-FORM-01-PROCEED-OPENS-THE-GEIDEA-CARD-FORM.spec.ts`
- Notes: Manual: TC-FUNC-005.

### TC-S3-FORM-02-CANCEL-DISCARDS-THE-ENTERED-DATA — Cancel on the card form closes it without saving a card and returns to Payment Methods
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Add Card Page/BC-S3-FORM-02-CANCEL-DISCARDS-THE-ENTERED-DATA.spec.ts`
- Notes: Manual: TC-FUNC-013.

### TC-S3-FORM-03-CARD-BRAND-ICON-FOLLOWS-THE-NUMBER — The card brand icon updates (Mastercard highlighted) as the number is typed
- Priority: Medium
- Type: Positive
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/Buyer Add Card Page/Not Executed/BC-S3-FORM-03-CARD-BRAND-ICON-FOLLOWS-THE-NUMBER.spec.ts`
- Notes: Manual: TC-FUNC-006. Blocked: the Geidea form shows the four brand logos in its header only; no element changes state while typing, so a highlighted brand cannot be checked.

### TC-S3-FORM-04-PROCEED-SENDS-ONE-PENNY-SESSION-REQUEST-FOR-AED — Proceed to Verification sends one penny-transaction session request for 1 AED and the Buyer business, and opens a single card form
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Add Card Page/BC-S3-FORM-04-PROCEED-SENDS-ONE-PENNY-SESSION-REQUEST-FOR-AED.spec.ts`
- Notes: Manual: extra.

### TC-S3-FORM-05-CARD-NUMBER-ACCEPTS-DIGITS-ONLY-AND-IS-GROUPED — Letters typed into Card number are ignored and the digits are shown in groups of four
- Priority: Low
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Add Card Page/BC-S3-FORM-05-CARD-NUMBER-ACCEPTS-DIGITS-ONLY-AND-IS-GROUPED.spec.ts`
- Notes: Manual: extra.

### TC-S3-FORM-06-EXPIRY-IS-FORMATTED-MM-SLASH-YY-AND-CVV-IS-THREE-DIGITS — Expiry is shown as MM/YY while typing and CVV keeps at most four digits (letters ignored)
- Priority: Low
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Add Card Page/BC-S3-FORM-06-EXPIRY-IS-FORMATTED-MM-SLASH-YY-AND-CVV-IS-THREE-DIGITS.spec.ts`
- Notes: Manual: extra.

### TC-S3-FORM-07-CVV-IS-HIDDEN-WHILE-IT-IS-TYPED — The CVV box hides what is typed (the digits are not shown in clear)
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Add Card Page/BC-S3-FORM-07-CVV-IS-HIDDEN-WHILE-IT-IS-TYPED.spec.ts`
- Notes: Manual: extra (manual TC_PAY_044 asks for the same on the payment form). Known defect: The CVV box is a plain tel input with no masking: the digits are shown in clear while typed (live 2026-10-23); the same Geidea form is used by the payment page (KI-BP-008).

### TC-S3-VAL-CVV-01-EMPTY-CVV-REJECTED — An empty CVV is not submitted: no 3-D Secure and the form stays
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Add Card Page/BC-S3-VAL-CVV-01-EMPTY-CVV-REJECTED.spec.ts`
- Notes: Manual: TC-VAL-013. Known defect: Clicking Save card with an empty CVV does nothing visible: no message tells the user what is missing.

### TC-S3-VAL-CVV-02-SHORT-CVV-REJECTED — A CVV of two digits (12) is refused with a message and 3-D Secure does not start
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Add Card Page/BC-S3-VAL-CVV-02-SHORT-CVV-REJECTED.spec.ts`
- Notes: Manual: extra.

### TC-S3-VAL-EXPIRY-01-EMPTY-EXPIRY-REJECTED — An empty Expiry date is not submitted: no 3-D Secure and the form stays
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Add Card Page/BC-S3-VAL-EXPIRY-01-EMPTY-EXPIRY-REJECTED.spec.ts`
- Notes: Manual: TC-VAL-006. Known defect: Clicking Save card with an empty Expiry date does nothing visible: no message tells the user what is missing.

### TC-S3-VAL-EXPIRY-02-PAST-EXPIRY-DATE-REJECTED — An expiry date in the past (01/20) is refused with a message and 3-D Secure does not start
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Add Card Page/BC-S3-VAL-EXPIRY-02-PAST-EXPIRY-DATE-REJECTED.spec.ts`
- Notes: Manual: extra.

### TC-S3-VAL-EXPIRY-03-IMPOSSIBLE-MONTH-REJECTED — An expiry date with an impossible month (13/30) is refused with a message and 3-D Secure does not start
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Add Card Page/BC-S3-VAL-EXPIRY-03-IMPOSSIBLE-MONTH-REJECTED.spec.ts`
- Notes: Manual: extra.

### TC-S3-VAL-NAME-01-EMPTY-NAME-REJECTED — An empty Name on card is not submitted: no 3-D Secure and the form stays
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Add Card Page/BC-S3-VAL-NAME-01-EMPTY-NAME-REJECTED.spec.ts`
- Notes: Manual: TC-VAL-017. Known defect: Clicking Save card with an empty Name on card does nothing visible, or the message appears only after leaving the field.

### TC-S3-VAL-NAME-02-NUMBERS-AND-SYMBOLS-IN-NAME-REJECTED — A Name on card of "12345!!!" shows "Please enter name on card" and is not submitted
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Add Card Page/BC-S3-VAL-NAME-02-NUMBERS-AND-SYMBOLS-IN-NAME-REJECTED.spec.ts`
- Notes: Manual: TC-VAL-019.

### TC-S3-VAL-NAME-03-VALID-NAME-IS-ACCEPTED — A valid alphabetic Name on card ("Test card") shows no validation message while typing
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Add Card Page/BC-S3-VAL-NAME-03-VALID-NAME-IS-ACCEPTED.spec.ts`
- Notes: Manual: TC-VAL-018.

### TC-S3-VAL-NUMBER-01-EMPTY-CARD-NUMBER-REJECTED — An empty Card number is not submitted: no 3-D Secure and the form stays
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Add Card Page/BC-S3-VAL-NUMBER-01-EMPTY-CARD-NUMBER-REJECTED.spec.ts`
- Notes: Manual: TC-VAL-002. Known defect: Clicking Save card with an empty Card number does nothing visible: no message tells the user what is missing.

### TC-S3-VAL-NUMBER-02-INCOMPLETE-CARD-NUMBER-REJECTED — An incomplete Card number (5123 4500) shows "Your card number is incomplete" and is not submitted
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Add Card Page/BC-S3-VAL-NUMBER-02-INCOMPLETE-CARD-NUMBER-REJECTED.spec.ts`
- Notes: Manual: TC-VAL-003.

### TC-S3-VAL-NUMBER-03-NUMBER-WITH-A-WRONG-CHECK-DIGIT-REJECTED — A 16-digit Card number with a wrong check digit (5123 4500 0000 0009) is refused with a message and 3-D Secure does not start
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Add Card Page/BC-S3-VAL-NUMBER-03-NUMBER-WITH-A-WRONG-CHECK-DIGIT-REJECTED.spec.ts`
- Notes: Manual: extra.

### TC-S4-3DS-01-AUTHENTICATION-NOT-AUTHENTICATED-BLOCKS-THE-SAVE — A 3-D Secure result of (N) Not Authenticated does not save the card and returns the user to the card form
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Add Card Page/BC-S4-3DS-01-AUTHENTICATION-NOT-AUTHENTICATED-BLOCKS-THE-SAVE.spec.ts`
- Notes: Manual: TC-VAL-020.

### TC-S4-3DS-02-AUTHENTICATION-UNAVAILABLE-BLOCKS-THE-SAVE — A 3-D Secure result of (U) Authentication not available does not save the card
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Add Card Page/BC-S4-3DS-02-AUTHENTICATION-UNAVAILABLE-BLOCKS-THE-SAVE.spec.ts`
- Notes: Manual: TC-VAL-020.

### TC-S4-DECLINE-01-DECLINED-TEST-EXPIRY-IS-NOT-SAVED — The declined test expiry (05/39) does not save the card and the user is told it failed
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Add Card Page/BC-S4-DECLINE-01-DECLINED-TEST-EXPIRY-IS-NOT-SAVED.spec.ts`
- Notes: Manual: TC-VAL-008. Known defect: After a declined card the form simply shows again with no message that the card was declined.

### TC-S4-GW-01-EXPIRED-CARD-TEST-EXPIRY — The test expiry for an expired card returns "Transaction failed - expired card" and nothing is saved
- Priority: Medium
- Type: Negative
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/Buyer Add Card Page/Not Executed/BC-S4-GW-01-EXPIRED-CARD-TEST-EXPIRY.spec.ts`
- Notes: Manual: TC-VAL-007. Blocked: the gateway test values that make Geidea answer this way were not supplied. The values tried on 2026-10-22 (04/27, 08/28, 01/37, 02/37, 05/37) saved the card instead of failing, so the case cannot be checked until the business gives the test values.

### TC-S4-GW-02-PROVIDER-TIMEOUT-TEST-EXPIRY — The test expiry for a provider timeout shows a timeout state and saves no card
- Priority: Medium
- Type: Negative
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/Buyer Add Card Page/Not Executed/BC-S4-GW-02-PROVIDER-TIMEOUT-TEST-EXPIRY.spec.ts`
- Notes: Manual: TC-VAL-009. Blocked: the gateway test values that make Geidea answer this way were not supplied. The values tried on 2026-10-22 (04/27, 08/28, 01/37, 02/37, 05/37) saved the card instead of failing, so the case cannot be checked until the business gives the test values.

### TC-S4-GW-03-UNSPECIFIED-PROVIDER-FAILURE-TEST-EXPIRY — The test expiry for an unspecified provider failure saves no card and shows a generic error
- Priority: Medium
- Type: Negative
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/Buyer Add Card Page/Not Executed/BC-S4-GW-03-UNSPECIFIED-PROVIDER-FAILURE-TEST-EXPIRY.spec.ts`
- Notes: Manual: TC-VAL-010. Blocked: the gateway test values that make Geidea answer this way were not supplied. The values tried on 2026-10-22 (04/27, 08/28, 01/37, 02/37, 05/37) saved the card instead of failing, so the case cannot be checked until the business gives the test values.

### TC-S4-GW-04-UNKNOWN-PROVIDER-ERROR-TEST-EXPIRY — The test expiry for an unknown provider error saves no card and shows a generic error
- Priority: Medium
- Type: Negative
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/Buyer Add Card Page/Not Executed/BC-S4-GW-04-UNKNOWN-PROVIDER-ERROR-TEST-EXPIRY.spec.ts`
- Notes: Manual: TC-VAL-011. Blocked: the gateway test values that make Geidea answer this way were not supplied. The values tried on 2026-10-22 (04/27, 08/28, 01/37, 02/37, 05/37) saved the card instead of failing, so the case cannot be checked until the business gives the test values.

### TC-S4-GW-05-CVV-NOT-PROCESSED-TEST-VALUE — The CVV test value for NOT_PROCESSED is handled with a warning and the card is not marked verified
- Priority: Medium
- Type: Negative
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/Buyer Add Card Page/Not Executed/BC-S4-GW-05-CVV-NOT-PROCESSED-TEST-VALUE.spec.ts`
- Notes: Manual: TC-VAL-015. Blocked: the CVV test value that returns NOT_PROCESSED was not supplied.

### TC-S4-GW-06-CVV-NO-MATCH-TEST-VALUE — The CVV test value for NO_MATCH is rejected with a CVV mismatch error
- Priority: Medium
- Type: Negative
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/Buyer Add Card Page/Not Executed/BC-S4-GW-06-CVV-NO-MATCH-TEST-VALUE.spec.ts`
- Notes: Manual: TC-VAL-016. Blocked: the CVV test value that returns NO_MATCH was not supplied.

### TC-S4-RETRY-01-CLICK-HERE-RETURNS-TO-THE-CARD-FORM — The "click here to go back and retry" link on the 3-D Secure screen asks for confirmation and, on Yes, returns the user to the card form without saving a card
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Add Card Page/BC-S4-RETRY-01-CLICK-HERE-RETURNS-TO-THE-CARD-FORM.spec.ts`
- Notes: Manual: TC-FUNC-014.

### TC-S4-RETRY-02-NO-ON-THE-RETRY-CONFIRMATION-KEEPS-THE-VERIFICATION-SCREEN — Answering No to "This will cancel your payment transaction..." keeps the 3-D Secure screen so the Buyer can still complete it
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Add Card Page/BC-S4-RETRY-02-NO-ON-THE-RETRY-CONFIRMATION-KEEPS-THE-VERIFICATION-SCREEN.spec.ts`
- Notes: Manual: extra.

### TC-S5-ADD-01-ADD-CARD-END-TO-END-SAVES-AND-LISTS-THE-CARD — A Buyer adds the Mastercard test card through Geidea and 3-D Secure (Y), sees "Card Saved Successfully", returns to Payment Methods and finds the card saved
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Add Card Page/BC-S5-ADD-01-ADD-CARD-END-TO-END-SAVES-AND-LISTS-THE-CARD.spec.ts`
- Notes: Manual: TC-FUNC-005/007/008/009/010, TC-VAL-004/012/014/018.

### TC-S5-ADD-02-SAME-CARD-CANNOT-BE-SAVED-TWICE — Saving the same card a second time is refused or replaces the first one, so only one copy is listed
- Priority: High
- Type: Negative
- Result: FAIL on purpose (known defect)
- Automation script path: `source/web/chrome/specs/Buyer Add Card Page/BC-S5-ADD-02-SAME-CARD-CANNOT-BE-SAVED-TWICE.spec.ts`
- Notes: Manual: extra. Known defect: The same card (same number, same currency) is saved again and listed again; every copy is marked Primary. Cleaned up by the script itself.

### TC-S5-ADD-03-ADDING-A-CARD-LEAVES-THE-ACCOUNT-WITH-ONE-PRIMARY — With one saved card, exactly one card carries the Primary badge
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Add Card Page/BC-S5-ADD-03-ADDING-A-CARD-LEAVES-THE-ACCOUNT-WITH-ONE-PRIMARY.spec.ts`
- Notes: Manual: TC-FUNC-011.

### TC-S5-MULTI-01-AMEX-TEST-CARD-ACCEPTED — A valid Amex test number (3DS2 frictionless) is accepted and proceeds to 3-D Secure
- Priority: Medium
- Type: Positive
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/Buyer Add Card Page/Not Executed/BC-S5-MULTI-01-AMEX-TEST-CARD-ACCEPTED.spec.ts`
- Notes: Manual: TC-VAL-005. Not executed by owner decision: only one real card is kept on the Buyer account, and a successful Amex save would add a second card.

### TC-S5-MULTI-02-SECOND-CARD-IN-ANOTHER-CURRENCY — A second card in another currency is saved and listed independently of the first
- Priority: Medium
- Type: Positive
- Result: NOT EXECUTED
- Automation script path: `source/web/chrome/specs/Buyer Add Card Page/Not Executed/BC-S5-MULTI-02-SECOND-CARD-IN-ANOTHER-CURRENCY.spec.ts`
- Notes: Manual: TC-FUNC-012. Blocked: the Buyer is offered AED only (see BC-S2-CUR-01) and one card only is kept (owner decision).

### TC-S6-A11Y-01-DELETE-ICON-HAS-A-NAME-AND-THE-DIALOG-IS-KEYBOARD-REACHABLE — The delete icon has the name "Delete Card" and the confirmation closes with Esc leaving the card
- Priority: Low
- Type: Edge
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Add Card Page/BC-S6-A11Y-01-DELETE-ICON-HAS-A-NAME-AND-THE-DIALOG-IS-KEYBOARD-REACHABLE.spec.ts`
- Notes: Manual: extra.

### TC-S6-DELETE-01-FAILED-DELETE-KEEPS-THE-CARD-AND-SAYS-SO — When the server refuses the delete the card stays listed and the Buyer is told (the delete answer is replaced locally with an error, nothing is deleted)
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Add Card Page/BC-S6-DELETE-01-FAILED-DELETE-KEEPS-THE-CARD-AND-SAYS-SO.spec.ts`
- Notes: Manual: extra.

### TC-S6-SAVED-01-SAVED-CARD-SHOWS-BRAND-MASKED-NUMBER-BANK-AND-CURRENCY — The saved card shows its brand (MASTERCARD), masked number 512345******0008, issuing bank and the currency AED - UNITED ARAB EMIRATES DIRHAM
- Priority: High
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Add Card Page/BC-S6-SAVED-01-SAVED-CARD-SHOWS-BRAND-MASKED-NUMBER-BANK-AND-CURRENCY.spec.ts`
- Notes: Manual: TC-FUNC-010.

### TC-S6-SAVED-02-FIRST-CARD-IS-PRIMARY — The first saved card for the entity and currency carries the Primary badge
- Priority: Medium
- Type: Positive
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Add Card Page/BC-S6-SAVED-02-FIRST-CARD-IS-PRIMARY.spec.ts`
- Notes: Manual: TC-FUNC-011.

### TC-S6-SAVED-03-FULL-CARD-NUMBER-AND-CVV-ARE-NEVER-SHOWN — The full card number and the CVV are not anywhere on the page or in the cards response
- Priority: Medium
- Type: Negative
- Result: Pass
- Automation script path: `source/web/chrome/specs/Buyer Add Card Page/BC-S6-SAVED-03-FULL-CARD-NUMBER-AND-CVV-ARE-NEVER-SHOWN.spec.ts`
- Notes: Manual: extra.

## Traceability: manual case to script (tab "Buyer Add Card Page", 37 cases)
| Manual case | Description | Script(s) |
|---|---|---|
| TC-FUNC-001 | Verify 'Before You Add a Card' informational notice is displayed | BC-S2-INFO-01-BEFORE-YOU-ADD-A-CARD-NOTICE-IS-SHOWN |
| TC-FUNC-002 | Verify security assurance message is shown before card capture | BC-S2-INFO-02-SECURITY-MESSAGE-IS-SHOWN-BEFORE-CAPTURE |
| TC-FUNC-003 | Verify currency selector lists AED, USD, and KWD options | BC-S2-CUR-01-CURRENCY-LIST-HAS-AED-USD-KWD |
| TC-FUNC-004 | Verify 'No card has been saved.' message shows when entity has zero saved cards | BC-S2-EMPTY-01-NO-CARD-MESSAGE-WHEN-NONE-SAVED |
| TC-FUNC-005 | Verify 'Proceed to Verification' redirects to Geidea Hosted Payment Page | BC-S3-FORM-01-PROCEED-OPENS-THE-GEIDEA-CARD-FORM, BC-S5-ADD-01-ADD-CARD-END-TO-END-SAVES-AND-LISTS-THE-CARD |
| TC-FUNC-006 | Verify card brand icon updates based on entered card number | BC-S3-FORM-03-CARD-BRAND-ICON-FOLLOWS-THE-NUMBER |
| TC-FUNC-007 | Verify submitting valid card details redirects to 3DS bank verification | BC-S5-ADD-01-ADD-CARD-END-TO-END-SAVES-AND-LISTS-THE-CARD |
| TC-FUNC-008 | Verify successful 3DS authentication leads to 'Card Saved Successfully' | BC-S5-ADD-01-ADD-CARD-END-TO-END-SAVES-AND-LISTS-THE-CARD |
| TC-FUNC-009 | Verify auto-redirect countdown and manual redirect option after card save | BC-S5-ADD-01-ADD-CARD-END-TO-END-SAVES-AND-LISTS-THE-CARD |
| TC-FUNC-010 | Verify newly added card appears under 'Saved Cards' with correct masked details | BC-S5-ADD-01-ADD-CARD-END-TO-END-SAVES-AND-LISTS-THE-CARD, BC-S6-SAVED-01-SAVED-CARD-SHOWS-BRAND-MASKED-NUMBER-BANK-AND-CURRENCY |
| TC-FUNC-011 | Verify first saved card for an entity/currency is marked 'Primary' | BC-S5-ADD-03-ADDING-A-CARD-LEAVES-THE-ACCOUNT-WITH-ONE-PRIMARY, BC-S6-SAVED-02-FIRST-CARD-IS-PRIMARY |
| TC-FUNC-012 | Verify multiple cards can be saved for the same entity across different currencies | BC-S5-MULTI-02-SECOND-CARD-IN-ANOTHER-CURRENCY |
| TC-FUNC-013 | Verify 'Cancel' on the Add Card form discards entered data without saving a card | BC-S3-FORM-02-CANCEL-DISCARDS-THE-ENTERED-DATA |
| TC-FUNC-014 | Verify 'click here to go back and retry' link on 3DS screen returns user to card entry | BC-S4-RETRY-01-CLICK-HERE-RETURNS-TO-THE-CARD-FORM |
| TC-FUNC-015 | Verify delete-card confirmation dialog appears before removing a saved card | BC-S1-DEL-01-DELETE-ASKS-FOR-CONFIRMATION, BC-S1-DEL-02-CONFIRMATION-NAMES-THE-CARD-ENDING |
| TC-FUNC-016 | Verify confirming deletion removes the card from Saved Cards list | BC-S1-DEL-04-CONFIRM-REMOVES-THE-CARD |
| TC-FUNC-017 | Verify dismissing the delete confirmation dialog leaves the card intact | BC-S1-DEL-03-CANCEL-KEEPS-THE-CARD |
| TC-VAL-001 | Verify 'Proceed to Verification' is blocked when no currency is selected | BC-S2-CUR-02-PROCEED-BLOCKED-WITHOUT-A-CURRENCY |
| TC-VAL-002 | Verify error is shown when Card Number is left blank | BC-S3-VAL-NUMBER-01-EMPTY-CARD-NUMBER-REJECTED |
| TC-VAL-003 | Verify error is shown when an incomplete/invalid Card Number is entered | BC-S3-VAL-NUMBER-02-INCOMPLETE-CARD-NUMBER-REJECTED |
| TC-VAL-004 | Verify a valid Mastercard test number (3DS2-Challenge) is accepted | BC-S5-ADD-01-ADD-CARD-END-TO-END-SAVES-AND-LISTS-THE-CARD |
| TC-VAL-005 | Verify a valid Amex test number (3DS2-Frictionless) is accepted | BC-S5-MULTI-01-AMEX-TEST-CARD-ACCEPTED |
| TC-VAL-006 | Verify error is shown when Expiry Date is left blank | BC-S3-VAL-EXPIRY-01-EMPTY-EXPIRY-REJECTED |
| TC-VAL-007 | Verify system correctly processes an expired-card test expiry value | BC-S4-GW-01-EXPIRED-CARD-TEST-EXPIRY |
| TC-VAL-008 | Verify system correctly processes a 'transaction declined' test expiry value | BC-S4-DECLINE-01-DECLINED-TEST-EXPIRY-IS-NOT-SAVED |
| TC-VAL-009 | Verify system correctly handles a 'provider connection timed out' test expiry value | BC-S4-GW-02-PROVIDER-TIMEOUT-TEST-EXPIRY |
| TC-VAL-010 | Verify system correctly handles an 'unspecified failure from the provider' test expiry value | BC-S4-GW-03-UNSPECIFIED-PROVIDER-FAILURE-TEST-EXPIRY |
| TC-VAL-011 | Verify system correctly handles an 'unknown provider error' test expiry value | BC-S4-GW-04-UNKNOWN-PROVIDER-ERROR-TEST-EXPIRY |
| TC-VAL-012 | Verify a valid expiry date (successful test value) is accepted and saves the card | BC-S5-ADD-01-ADD-CARD-END-TO-END-SAVES-AND-LISTS-THE-CARD |
| TC-VAL-013 | Verify error is shown when CVV is left blank | BC-S3-VAL-CVV-01-EMPTY-CVV-REJECTED |
| TC-VAL-014 | Verify CVV value that triggers a MATCH response is accepted | BC-S5-ADD-01-ADD-CARD-END-TO-END-SAVES-AND-LISTS-THE-CARD |
| TC-VAL-015 | Verify CVV value that triggers a NOT_PROCESSED response is handled correctly | BC-S4-GW-05-CVV-NOT-PROCESSED-TEST-VALUE |
| TC-VAL-016 | Verify CVV value that triggers a NO_MATCH response is rejected | BC-S4-GW-06-CVV-NO-MATCH-TEST-VALUE |
| TC-VAL-017 | Verify error is shown when Name on Card is left blank | BC-S3-VAL-NAME-01-EMPTY-NAME-REJECTED |
| TC-VAL-018 | Verify Name on Card accepts a valid alphabetic value | BC-S3-VAL-NAME-03-VALID-NAME-IS-ACCEPTED, BC-S5-ADD-01-ADD-CARD-END-TO-END-SAVES-AND-LISTS-THE-CARD |
| TC-VAL-019 | Verify system behaviour when special characters/numbers are entered in Name on Card | BC-S3-VAL-NAME-02-NUMBERS-AND-SYMBOLS-IN-NAME-REJECTED |
| TC-VAL-020 | Verify a failed/negative 3DS Authentication Result blocks card save | BC-S4-3DS-01-AUTHENTICATION-NOT-AUTHENTICATED-BLOCKS-THE-SAVE, BC-S4-3DS-02-AUTHENTICATION-UNAVAILABLE-BLOCKS-THE-SAVE |

Scripts with no manual case (page-level gap review, 2026-10-22): BC-S2-API-01, BC-S2-API-02, BC-S2-CUR-03, BC-S2-E2E-01, BC-S2-NAV-01, BC-S2-RESP-01, BC-S3-FORM-04, BC-S3-FORM-05, BC-S3-FORM-06, BC-S3-FORM-07, BC-S3-VAL-CVV, BC-S3-VAL-EXPIRY, BC-S3-VAL-EXPIRY, BC-S3-VAL-NUMBER, BC-S4-RETRY-02, BC-S5-ADD-02, BC-S6-A11Y-01, BC-S6-DELETE-01, BC-S6-SAVED-03.
