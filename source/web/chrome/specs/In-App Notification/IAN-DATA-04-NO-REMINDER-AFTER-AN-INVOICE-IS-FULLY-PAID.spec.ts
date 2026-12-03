import { plainTest as test, expect, listFor, msgs, invoiceOf, amountOf, day, TEMPLATE, signedInContext, openHome, BAD_TEXT } from './_support/notif';

// Manual: TC_IAN_024.
// READ ONLY. Checks the notifications that the earlier real UAT events (invoices raised, paid, rejected, withdrawn, ...) left in the notification centre of the two test accounts. Nothing is created or changed.
test("IAN-DATA-04-NO-REMINDER-AFTER-AN-INVOICE-IS-FULLY-PAID No due reminder was raised for an invoice after it was fully paid", async ({ browser }) => {
  const sup = await listFor(browser, 'supplier');
  const buy = await listFor(browser, 'buyer');
  const MB = (n: { notificationMessage: string }) => /MILTON BUYERS/.test(n.notificationMessage);
  const paidAt = new Map<string, string>();
  for (const n of msgs(buy, TEMPLATE.PAID)) if (!/Remaining balance/.test(n.notificationMessage)) paidAt.set(invoiceOf(n.notificationMessage), n.createdDateTime);
  expect(paidAt.size).toBeGreaterThan(10);
  const late = msgs(buy, TEMPLATE.REMINDER).filter((r) => { const t = paidAt.get(invoiceOf(r.notificationMessage)); return t && r.createdDateTime > t; });
  expect(late.map((n) => n.notificationMessage), 'reminders raised after the invoice was paid').toEqual([]);
});
