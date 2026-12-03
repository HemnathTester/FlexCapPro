import { plainTest as test, expect, listFor, msgs, invoiceOf, amountOf, day, TEMPLATE, signedInContext, openHome, BAD_TEXT } from './_support/notif';

// Manual: TC_IAN_039.
// READ ONLY. Checks the notifications that the earlier real UAT events (invoices raised, paid, rejected, withdrawn, ...) left in the notification centre of the two test accounts. Nothing is created or changed.
test("IAN-DATA-13-BUYER-IS-TOLD-WHY-THE-PAYMENT-FAILED The Buyer's failed-payment notification gives the reason so the Buyer can retry", async ({ browser }) => {
  const sup = await listFor(browser, 'supplier');
  const buy = await listFor(browser, 'buyer');
  const MB = (n: { notificationMessage: string }) => /MILTON BUYERS/.test(n.notificationMessage);
  const failed = msgs(buy, TEMPLATE.PAY_FAILED);
  expect(failed.length).toBeGreaterThan(0);
  for (const n of failed) {
    expect(n.audienceCode).toBe('BUYER_RECIPIENT');
    expect(n.notificationMessage.split('Reason:')[1]?.trim().length ?? 0).toBeGreaterThan(10);
  }
});
