import { plainTest as test, expect, listFor, msgs, invoiceOf, amountOf, day, TEMPLATE, signedInContext, openHome, BAD_TEXT } from './_support/notif';

// Manual: TC_IAN_025.
// READ ONLY. Checks the notifications that the earlier real UAT events (invoices raised, paid, rejected, withdrawn, ...) left in the notification centre of the two test accounts. Nothing is created or changed.
test("IAN-DATA-05-WITHDRAWN-INVOICE-NOTIFIES-SUPPLIER-AND-BUYER Each invoice the Supplier withdrew produced a notification for the Supplier and for the Buyer (\"no longer due\")", async ({ browser }) => {
  const sup = await listFor(browser, 'supplier');
  const buy = await listFor(browser, 'buyer');
  const MB = (n: { notificationMessage: string }) => /MILTON BUYERS/.test(n.notificationMessage);
  const supW = msgs(sup, TEMPLATE.WITHDRAWN).filter(MB);
  const buyW = msgs(buy, TEMPLATE.WITHDRAWN);
  expect(supW.length).toBeGreaterThan(0);
  const buyer = new Set(buyW.map((n) => invoiceOf(n.notificationMessage)));
  expect(supW.map((n) => invoiceOf(n.notificationMessage)).filter((i) => !buyer.has(i))).toEqual([]);
  for (const n of buyW) expect(n.notificationMessage).toMatch(/This invoice is no longer due/);
});
