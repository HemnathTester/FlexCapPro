import { plainTest as test, expect, listFor, msgs, invoiceOf, amountOf, day, TEMPLATE, signedInContext, openHome, BAD_TEXT } from './_support/notif';

// Manual: TC_IAN_031.
// READ ONLY. Checks the notifications that the earlier real UAT events (invoices raised, paid, rejected, withdrawn, ...) left in the notification centre of the two test accounts. Nothing is created or changed.
test("IAN-DATA-08-FINAL-REJECTION-NOTIFIES-SUPPLIER-AND-BUYER A rejected invoice produced a notification for both the Supplier and the Buyer with the reason", async ({ browser }) => {
  const sup = await listFor(browser, 'supplier');
  const buy = await listFor(browser, 'buyer');
  const MB = (n: { notificationMessage: string }) => /MILTON BUYERS/.test(n.notificationMessage);
  const supX = msgs(sup, TEMPLATE.REJECTED).filter(MB);
  const buyX = msgs(buy, TEMPLATE.REJECTED);
  expect(supX.length).toBeGreaterThan(0);
  const buyer = new Set(buyX.map((n) => invoiceOf(n.notificationMessage)));
  expect(supX.map((n) => invoiceOf(n.notificationMessage)).filter((i) => !buyer.has(i))).toEqual([]);
  for (const n of [...supX, ...buyX]) expect(n.notificationMessage).toMatch(/has rejected invoice .+ for AED .+\. Reason: .+/);
});
