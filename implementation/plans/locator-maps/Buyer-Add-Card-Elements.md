# Buyer Add Card Page — Locator Map

Captured from the live UAT screens 2026-10-22 (Buyer MILTON BUYERS DUBAI). Page: `/freightForwarders/transaction` ("Payment Methods"), reached from the Dashboard banner button VIEW CARD DETAILS.

## Payment Methods page
| Element | Locator |
|---|---|
| Heading | text "Payment Methods" |
| Notice panel | text "Before you add a card" (four lines) |
| Currency choice | text "United Arab Emirates Dirham" (a radio card; only AED is offered) |
| Selected summary | text "Selected:" and its parent ("Selected: AED" / "None") |
| Proceed button | role button "Proceed to Verification" (disabled until a currency is chosen) |
| Saved Cards panel | text "Saved Cards"; empty state "No card has been saved." |
| Saved card | text "MASTERCARD 512345******0008 AFRILAND FIRST BANK AED - UNITED ARAB EMIRATES DIRHAM", badge "Primary" |
| Delete icon | `button.delete-btn` (title "Delete Card", icon `i.bi-trash-fill`) |
| Delete dialog | `.swal2-popup` ("Are you sure? You want to delete the card"), `.swal2-confirm` "Yes, do it!", `.swal2-cancel` "Cancel" |
| Cards request | `GET /auth/business-card/getBusinessCardsByBusinessId/<businessId>` |
| Delete request | `DELETE /auth/business-card/delete/<cardId>` |
| Penny session request | `POST /auth/psp/geIdea/token/session/generate` with `{"amount":1,"currency":"AED","businessId":<id>}` |

## Geidea hosted card form (iframe `payments.geidea.ae/hpp/checkout/`)
| Element | Locator (inside the frame) |
|---|---|
| Title | text "Add your card details" |
| Card number | `input[name=number]` (placeholder "1234 1234 1234 1234", grouped in fours) |
| Expiry date | `input[name=expiry]` (MM/YY) |
| CVV | `input[name=cvv]` (up to four digits) |
| Name on card | `input[name=owner]` |
| Save card | `button[data-geidea-action=purchase]` (class `gebtn-disabled` when blocked) |
| Cancel | role button "Cancel" |
| Messages | "Your card number is incomplete", "Please enter name on card" |

## 3-D Secure (nested frame `na.gateway.mastercard.com/acs/...`)
| Element | Locator |
|---|---|
| Title | "ACS Emulator for 3DS V2" |
| Result | `select`: (Y) successful, (N) not authenticated, (N) cancelled, (U) not available, (R) rejected, (E) server error, (AI) API gateway error |
| Submit | `input[type=submit]` |
| Retry | link "click here" ("Please click here to go back and retry"); asks "This will cancel your payment transaction and return you to the checkout page. Are you sure you want to cancel?" with Yes / No |

## After a successful save (in the Geidea frame)
"Card Saved Successfully", "You will be redirected automatically to merchant website after 15 sec", link "Go to Merchant Website".
