import { plainTest as test, expect, listFor, msgs, invoiceOf, amountOf, day, TEMPLATE, signedInContext, openHome, BAD_TEXT } from './_support/notif';

// Manual: TC_IAN_029.
// READ ONLY. Checks the notifications that the earlier real UAT events (invoices raised, paid, rejected, withdrawn, ...) left in the notification centre of the two test accounts. Nothing is created or changed.
test("IAN-DATA-07-DISPUTE-NOTIFIES-SUPPLIER-AND-BUYER Disputing a rejection request notifies the Supplier (confirmation) and the Buyer (the Supplier disputed their request)", async ({ browser }) => {
  const sup = await listFor(browser, 'supplier');
  const buy = await listFor(browser, 'buyer');
  const MB = (n: { notificationMessage: string }) => /MILTON BUYERS/.test(n.notificationMessage);
  const supD = msgs(sup, TEMPLATE.DISPUTED);
  const buyD = msgs(buy, TEMPLATE.DISPUTED);
  expect(supD.length).toBeGreaterThan(0);
  expect(buyD.length).toBeGreaterThan(0);
  const buyer = new Set(buyD.map((n) => invoiceOf(n.notificationMessage)));
  expect(supD.map((n) => invoiceOf(n.notificationMessage)).filter((i) => !buyer.has(i))).toEqual([]);
  for (const n of buyD) expect(n.notificationMessage).toMatch(/has disputed your rejection request for invoice/);
});
