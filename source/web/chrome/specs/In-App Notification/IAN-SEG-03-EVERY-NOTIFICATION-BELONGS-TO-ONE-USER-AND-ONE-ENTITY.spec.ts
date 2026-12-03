import { plainTest as test, expect, listFor, msgs, invoiceOf, amountOf, day, TEMPLATE, signedInContext, openHome, BAD_TEXT } from './_support/notif';

// Manual: TC_IAN_061.
// READ ONLY. Checks the notifications that the earlier real UAT events (invoices raised, paid, rejected, withdrawn, ...) left in the notification centre of the two test accounts. Nothing is created or changed.
test("IAN-SEG-03-EVERY-NOTIFICATION-BELONGS-TO-ONE-USER-AND-ONE-ENTITY All notifications in a list belong to the same signed-in user and the same entity", async ({ browser }) => {
  const sup = await listFor(browser, 'supplier');
  const buy = await listFor(browser, 'buyer');
  const MB = (n: { notificationMessage: string }) => /MILTON BUYERS/.test(n.notificationMessage);
  for (const l of [sup, buy]) {
    expect(new Set(l.data.notifications.map((n) => n.userId)).size).toBe(1);
    expect(new Set(l.data.notifications.map((n) => n.businessId)).size).toBe(1);
  }
  expect(sup.data.notifications[0].userId).not.toBe(buy.data.notifications[0].userId);
  expect(sup.data.notifications[0].businessId).not.toBe(buy.data.notifications[0].businessId);
});
