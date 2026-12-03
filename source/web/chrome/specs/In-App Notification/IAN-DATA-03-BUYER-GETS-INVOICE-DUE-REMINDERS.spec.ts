import { plainTest as test, expect, listFor, msgs, invoiceOf, amountOf, day, TEMPLATE, signedInContext, openHome, BAD_TEXT } from './_support/notif';

// Manual: TC_IAN_023.
// READ ONLY. Checks the notifications that the earlier real UAT events (invoices raised, paid, rejected, withdrawn, ...) left in the notification centre of the two test accounts. Nothing is created or changed.
test("IAN-DATA-03-BUYER-GETS-INVOICE-DUE-REMINDERS The Buyer receives invoice due / threshold reminders with the outstanding amount; the Supplier does not", async ({ browser }) => {
  const sup = await listFor(browser, 'supplier');
  const buy = await listFor(browser, 'buyer');
  const MB = (n: { notificationMessage: string }) => /MILTON BUYERS/.test(n.notificationMessage);
  const list = msgs(buy, TEMPLATE.REMINDER);
  expect(list.length).toBeGreaterThan(0);
  for (const n of list) {
    expect(n.audienceCode).toBe('RECIPIENT');
    expect(n.notificationMessage).toMatch(/(is due in -?\d+ day\(s\)|has a Threshold Date in -?\d+ day\(s\))/);
    expect(n.notificationMessage).toMatch(/AED [\d,.]+/);
  }
  expect(msgs(sup, TEMPLATE.REMINDER)).toEqual([]);
});
