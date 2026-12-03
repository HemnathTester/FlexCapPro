import { plainTest as test, expect, listFor, msgs, invoiceOf, amountOf, day, TEMPLATE, signedInContext, openHome, BAD_TEXT } from './_support/notif';

// Manual: TC_IAN_062.
// READ ONLY. Checks the notifications that the earlier real UAT events (invoices raised, paid, rejected, withdrawn, ...) left in the notification centre of the two test accounts. Nothing is created or changed.
test("IAN-DATA-26-AMOUNTS-IN-RECENT-NOTIFICATIONS-USE-TWO-DECIMALS-AND-THOUSANDS-SEPARATORS Amounts in notifications raised since 31 Oct 2026 are written like AED 2,625.00", async ({ browser }) => {
  const sup = await listFor(browser, 'supplier');
  const buy = await listFor(browser, 'buyer');
  const MB = (n: { notificationMessage: string }) => /MILTON BUYERS/.test(n.notificationMessage);
  const recent = [...sup.data.notifications, ...buy.data.notifications].filter((n) => n.createdDateTime >= '2026-10-31' && /AED/.test(n.notificationMessage));
  expect(recent.length).toBeGreaterThan(10);
  const bad = recent.flatMap((n) => n.notificationMessage.match(/AED [\d,.]+/g)!.map((a) => a.replace(/\.$/, ''))).filter((a) => !/^AED \d{1,3}(,\d{3})*\.\d{2}$/.test(a));
  expect(bad, 'amounts not in the AED 1,234.00 format').toEqual([]);
});
