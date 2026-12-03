import { plainTest as test, expect, listFor, msgs, invoiceOf, amountOf, day, TEMPLATE, signedInContext, openHome, BAD_TEXT } from './_support/notif';

// Manual: TC_IAN_053.
// READ ONLY. Checks the notifications that the earlier real UAT events (invoices raised, paid, rejected, withdrawn, ...) left in the notification centre of the two test accounts. Nothing is created or changed.
test("IAN-DATA-23-SUPPLIER-COUNTS-ADD-UP The Supplier total, unread and read counts agree with the notifications returned", async ({ browser }) => {
  const sup = await listFor(browser, 'supplier');
  const buy = await listFor(browser, 'buyer');
  const MB = (n: { notificationMessage: string }) => /MILTON BUYERS/.test(n.notificationMessage);
  const d = sup.data;
  expect(d.notifications.length).toBe(d.totalNotification);
  expect(d.notificationUnread + d.notificationRead).toBe(d.totalNotification);
  expect(d.notifications.filter((x) => !x.messageViewed).length).toBe(d.notificationUnread);
});
