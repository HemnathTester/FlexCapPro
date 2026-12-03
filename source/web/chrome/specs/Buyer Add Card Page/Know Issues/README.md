# Know Issues — Buyer Add Card Page

Defects found while building and running the Buyer Add Card Page suite on UAT (2026-10-22, Chrome, Buyer MILTON BUYERS DUBAI).
Each issue has its own file, a screenshot taken by the run, the manual test case it relates to and the automated scripts that reproduce it.
The scripts for these issues are tagged `@known-defect`: they assert the CORRECT behaviour, so they fail until the issue is fixed (and are reported separately, not as new regressions).
IDs use the prefix `KI-BC-`.
**These issues are NOT raised with the development team yet (standing owner decision): they are only captured here and will be raised together once all the modules are finished.**
When an issue is fixed, remove the tag from the scripts and the "(known defect)" note in the scenario catalog, and set the issue status to Closed here.

| ID | Issue | Severity | Area | Scripts | Status |
|---|---|---|---|---|---|
| [KI-BC-001](KI-BC-001.md) | Empty Card number, Expiry date, CVV or Name on card: Save card does nothing visible and no message says what is missing | Medium | Geidea card form | 4 | Open |
| [KI-BC-002](KI-BC-002.md) | The delete confirmation does not say which card is being deleted | Low | Saved Cards > delete | 1 | Open |
| [KI-BC-003](KI-BC-003.md) | Only AED is offered in Add New Card (the manual expects AED, USD and KWD) | Medium | Add New Card > currency | 1 | Open |
| [KI-BC-004](KI-BC-004.md) | A declined card gives no message | Medium | Geidea card form > after 3-D Secure | 1 | Open |
| [KI-BC-005](KI-BC-005.md) | The same card can be saved again and every copy is marked Primary | High | Add New Card / Saved Cards | 1 | Open |
| [KI-BC-006](KI-BC-006.md) | "No card has been saved." is shown while the cards load and when the list fails to load | Medium | Saved Cards panel | 2 | Open |
| [KI-BC-007](KI-BC-007.md) | The CVV box shows the digits in clear while they are typed | Medium | Geidea card form | 1 | Open |

11 scripts are tagged `@known-defect` and fail on purpose.

## Open questions for the business analyst

- **OQ-BC-1:** Which currencies should a Buyer be offered (the manual expects AED, USD and KWD; the live page offers AED only)? Does it depend on the account (KI-BC-003)?
- **OQ-BC-2:** What are the Geidea sandbox test values that make the gateway answer "expired card", "provider timeout", "unspecified failure", "unknown provider error", CVV NOT_PROCESSED and CVV NO_MATCH? The values tried on 2026-10-22 (expiry 04/27, 08/28, 01/37, 02/37, 05/37) saved the card instead of failing, so six manual cases are Not Executed.
- **OQ-BC-3:** Should saving the same card twice be allowed (KI-BC-005)? If it is, which copy is Primary?
- **OQ-BC-4:** The Dashboard banner "To enable bulk payments, a penny transaction is required..." with VIEW CARD DETAILS still shows when a card is saved (seen with the earlier card 555555******4444 and again with the test card 512345******0008). What makes the banner go away: a verified penny transaction, a Primary card, or something else? If a saved card should remove it, this is a defect.

## Observations (not defects)

- The Buyer account already had one saved card (MASTERCARD 555555******4444, AED, Primary). Following the owner's instruction it was deleted and the Geidea test card 512345******0008 was added; **the test card stays saved**. Every run deletes the saved card at least once (delete scripts, empty-state check) and ends by adding it back (BC-S5-ADD-01).
- "Save card" is blocked by a CSS class (gebtn-disabled), not by the HTML disabled attribute; the scripts read both.
- The CVV box accepts four digits (needed for Amex).
- The delete icon has the name "Delete Card", and the delete confirmation closes with Esc.
- Geidea shows "Card Saved Successfully", counts down 15 seconds and offers "Go to Merchant Website".
- The 3-D Secure screen is a bank emulator ("ACS Emulator for 3DS V2") with seven results; the retry link "click here" asks "This will cancel your payment transaction... Are you sure?" with Yes and No.
