import { plainTest as test, expect, listFor, msgs, invoiceOf, amountOf, day, TEMPLATE, signedInContext, openHome, BAD_TEXT } from './_support/notif';

// Manual: TC_IAN_054.
// READ ONLY. Checks the notifications that the earlier real UAT events (invoices raised, paid, rejected, withdrawn, ...) left in the notification centre of the two test accounts. Nothing is created or changed.
test("IAN-DATA-21-SUPPLIER-LIST-IS-NEWEST-FIRST The Supplier list from the server is ordered newest first", async ({ browser }) => {
  const sup = await listFor(browser, 'supplier');
  const buy = await listFor(browser, 'buyer');
  const MB = (n: { notificationMessage: string }) => /MILTON BUYERS/.test(n.notificationMessage);
  const a = sup.data.notifications;
  expect(a.length).toBeGreaterThan(10);
  for (let i = 1; i < a.length; i++) expect(a[i - 1].createdDateTime >= a[i].createdDateTime).toBe(true);
});
