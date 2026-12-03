import { test } from '@playwright/test';

// NOT EXECUTED: the Geidea test card is always approved and an outage or a declining saved card cannot be produced on UAT (the 3-D Secure N case on the card page is covered by BP-S14-MAKEPAY-08).
test("BP-S17-NE-PSP-01-A-DECLINED-CARD-AND-A-PAYMENT-SERVICE-OUTAGE-ARE-REPORTED-AND-NOTHING-IS-PAID A saved card that the bank declines, and the payment service being down, show an error and leave the invoice Pending", async () => {
  test.fixme(true, "NOT EXECUTED: the Geidea test card is always approved and an outage or a declining saved card cannot be produced on UAT (the 3-D Secure N case on the card page is covered by BP-S14-MAKEPAY-08).");
});
