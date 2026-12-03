import { plainTest as test, expect, listFor, msgs, invoiceOf, amountOf, day, TEMPLATE, signedInContext, openHome, BAD_TEXT } from './_support/notif';

// Manual: TC_IAN_021.
// READ ONLY. Checks the notifications that the earlier real UAT events (invoices raised, paid, rejected, withdrawn, ...) left in the notification centre of the two test accounts. Nothing is created or changed.
test("IAN-DATA-02-BUYER-INVOICE-NOTIFICATION-ASKS-FOR-PAYMENT-BEFORE-THRESHOLD The Buyer's \"invoice received\" notification names the supplier, the amount, the dates and asks for payment before the threshold date", async ({ browser }) => {
  const sup = await listFor(browser, 'supplier');
  const buy = await listFor(browser, 'buyer');
  const MB = (n: { notificationMessage: string }) => /MILTON BUYERS/.test(n.notificationMessage);
  const list = msgs(buy, TEMPLATE.INVOICE_RAISED);
  expect(list.length).toBeGreaterThan(20);
  for (const n of list) {
    expect(n.audienceCode).toBe('BUYER_RECIPIENT');
    expect(n.notificationMessage).toMatch(/has raised invoice .+ to .+ for AED [\d,.]+\. (Due Date|Raised on FCP): .+ \| Threshold Date: .+\. Please complete payment before the threshold date\./);
  }
});
