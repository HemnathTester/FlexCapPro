import { plainTest as test, expect, listFor, msgs, invoiceOf, amountOf, day, TEMPLATE, signedInContext, openHome, BAD_TEXT } from './_support/notif';

// Manual: TC_IAN_019.
// READ ONLY. Checks the notifications that the earlier real UAT events (invoices raised, paid, rejected, withdrawn, ...) left in the notification centre of the two test accounts. Nothing is created or changed.
test("IAN-DATA-01-INVOICE-RAISED-NOTIFIES-SUPPLIER-AND-BUYER Every invoice the Supplier raised for MILTON BUYERS produced a notification for the Supplier and one for the Buyer", async ({ browser }) => {
  const sup = await listFor(browser, 'supplier');
  const buy = await listFor(browser, 'buyer');
  const MB = (n: { notificationMessage: string }) => /MILTON BUYERS/.test(n.notificationMessage);
  const sent = msgs(sup, TEMPLATE.INVOICE_RAISED).filter(MB);
  const raised = new Set(msgs(buy, TEMPLATE.INVOICE_RAISED).map((n) => invoiceOf(n.notificationMessage)));
  expect(sent.length).toBeGreaterThan(20);
  for (const n of sent) expect(n.notificationMessage).toMatch(/has sent invoice .+ to MILTON BUYERS for AED/);
  const missing = sent.map((n) => invoiceOf(n.notificationMessage)).filter((i) => !raised.has(i));
  expect(missing, 'invoices the Supplier was told about but the Buyer was not').toEqual([]);
});
