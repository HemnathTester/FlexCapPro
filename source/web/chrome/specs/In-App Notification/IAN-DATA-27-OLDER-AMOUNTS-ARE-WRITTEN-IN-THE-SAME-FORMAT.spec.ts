import { plainTest as test, expect, listFor, msgs, invoiceOf, amountOf, day, TEMPLATE, signedInContext, openHome, BAD_TEXT } from './_support/notif';

// Manual: TC_IAN_062. KNOWN DEFECT KI-IAN-007 (Know Issues): the script asserts the correct behaviour and fails until it is fixed.
// READ ONLY. Checks the notifications that the earlier real UAT events (invoices raised, paid, rejected, withdrawn, ...) left in the notification centre of the two test accounts. Nothing is created or changed.
test("IAN-DATA-27-OLDER-AMOUNTS-ARE-WRITTEN-IN-THE-SAME-FORMAT Every amount in every notification is written like AED 1,234.00 (older notifications too) @known-defect KI-IAN-007", async ({ browser }) => {
  const sup = await listFor(browser, 'supplier');
  const buy = await listFor(browser, 'buyer');
  const MB = (n: { notificationMessage: string }) => /MILTON BUYERS/.test(n.notificationMessage);
  const all = [...sup.data.notifications, ...buy.data.notifications].filter((n) => /AED/.test(n.notificationMessage));
  const bad = all.flatMap((n) => n.notificationMessage.match(/AED [\d,.]+/g)!.map((a) => a.replace(/\.$/, ''))).filter((a) => !/^AED \d{1,3}(,\d{3})*\.\d{2}$/.test(a));
  expect([...new Set(bad)].slice(0, 10), 'amounts such as AED 1000.0 or AED 10').toEqual([]);
});
