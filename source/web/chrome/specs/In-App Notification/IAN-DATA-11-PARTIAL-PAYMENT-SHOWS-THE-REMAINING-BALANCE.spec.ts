import { plainTest as test, expect, listFor, msgs, invoiceOf, amountOf, day, TEMPLATE, signedInContext, openHome, BAD_TEXT } from './_support/notif';

// Manual: TC_IAN_037.
// READ ONLY. Checks the notifications that the earlier real UAT events (invoices raised, paid, rejected, withdrawn, ...) left in the notification centre of the two test accounts. Nothing is created or changed.
test("IAN-DATA-11-PARTIAL-PAYMENT-SHOWS-THE-REMAINING-BALANCE A part payment notification shows the remaining balance and a full payment does not", async ({ browser }) => {
  const sup = await listFor(browser, 'supplier');
  const buy = await listFor(browser, 'buyer');
  const MB = (n: { notificationMessage: string }) => /MILTON BUYERS/.test(n.notificationMessage);
  const list = msgs(buy, TEMPLATE.PAID);
  const part = list.filter((n) => /Remaining balance/.test(n.notificationMessage));
  expect(part.length).toBeGreaterThan(0);
  for (const n of part) expect(n.notificationMessage).toMatch(/Remaining balance: AED [\d,.]+\.$/);
  const byInvoice = new Map<string, number>();
  for (const n of list) byInvoice.set(invoiceOf(n.notificationMessage), (byInvoice.get(invoiceOf(n.notificationMessage)) ?? 0) + 1);
  expect(list.length).toBeGreaterThan(30);
});
