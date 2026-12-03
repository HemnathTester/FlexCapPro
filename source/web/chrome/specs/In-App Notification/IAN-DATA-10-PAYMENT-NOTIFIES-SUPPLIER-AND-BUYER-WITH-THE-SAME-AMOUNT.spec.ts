import { plainTest as test, expect, listFor, msgs, invoiceOf, amountOf, day, TEMPLATE, signedInContext, openHome, BAD_TEXT } from './_support/notif';

// Manual: TC_IAN_037.
// READ ONLY. Checks the notifications that the earlier real UAT events (invoices raised, paid, rejected, withdrawn, ...) left in the notification centre of the two test accounts. Nothing is created or changed.
test("IAN-DATA-10-PAYMENT-NOTIFIES-SUPPLIER-AND-BUYER-WITH-THE-SAME-AMOUNT Every payment of MILTON BUYERS produced a Supplier and a Buyer notification for the same invoice and amount", async ({ browser }) => {
  const sup = await listFor(browser, 'supplier');
  const buy = await listFor(browser, 'buyer');
  const MB = (n: { notificationMessage: string }) => /MILTON BUYERS/.test(n.notificationMessage);
  const key = (n: { notificationMessage: string }) => invoiceOf(n.notificationMessage) + '|' + amountOf(n.notificationMessage);
  const supP = msgs(sup, TEMPLATE.PAID).filter(MB).map(key).sort();
  const buyP = msgs(buy, TEMPLATE.PAID).map(key).sort();
  expect(supP.length).toBeGreaterThan(30);
  const count = (a: string[]) => a.reduce((m, k) => m.set(k, (m.get(k) ?? 0) + 1), new Map<string, number>());
  const cs = count(supP), cb = count(buyP);
  const diff = [...cs].filter(([k, v]) => cb.get(k) !== v).map(([k, v]) => k + ' supplier=' + v + ' buyer=' + (cb.get(k) ?? 0));
  expect(diff, 'payments where the two sides disagree').toEqual([]);
});
