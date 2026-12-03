import { test } from '@playwright/test';

// NOT EXECUTED: a discount / credit note cannot be created from the supplier invoice form used here; the 7 existing discounted invoices are not Pending, so Make Payment is not offered for them.
test("BP-S17-NE-DISC-01-MAKE-PAYMENT-ON-A-DISCOUNTED-INVOICE-SHOWS-THE-DISCOUNTED-AMOUNT Make Payment on an invoice with a discount shows the discounted amount and the due amount after the discount", async () => {
  test.fixme(true, "NOT EXECUTED: a discount / credit note cannot be created from the supplier invoice form used here; the 7 existing discounted invoices are not Pending, so Make Payment is not offered for them.");
});
