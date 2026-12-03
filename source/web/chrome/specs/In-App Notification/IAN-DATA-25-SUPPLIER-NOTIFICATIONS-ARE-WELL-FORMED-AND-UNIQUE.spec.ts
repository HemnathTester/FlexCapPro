import { plainTest as test, expect, listFor, msgs, invoiceOf, amountOf, day, TEMPLATE, signedInContext, openHome, BAD_TEXT } from './_support/notif';

// Manual: TC_IAN_062.
// READ ONLY. Checks the notifications that the earlier real UAT events (invoices raised, paid, rejected, withdrawn, ...) left in the notification centre of the two test accounts. Nothing is created or changed.
test("IAN-DATA-25-SUPPLIER-NOTIFICATIONS-ARE-WELL-FORMED-AND-UNIQUE Every Supplier notification has an id, message, date, read flag, user and entity, and no id repeats", async ({ browser }) => {
  const sup = await listFor(browser, 'supplier');
  const buy = await listFor(browser, 'buyer');
  const MB = (n: { notificationMessage: string }) => /MILTON BUYERS/.test(n.notificationMessage);
  const a = sup.data.notifications;
  expect(new Set(a.map((x) => x.id)).size).toBe(a.length);
  for (const x of a) {
    expect(typeof x.id).toBe('number');
    expect(x.notificationMessage.trim().length).toBeGreaterThan(10);
    expect(x.notificationMessage).not.toMatch(BAD_TEXT);
    expect(Number.isNaN(Date.parse(x.createdDateTime))).toBe(false);
    expect(typeof x.messageViewed).toBe('boolean');
    expect(x.userId).toBeGreaterThan(0);
    expect(x.businessId).toBeGreaterThan(0);
  }
});
