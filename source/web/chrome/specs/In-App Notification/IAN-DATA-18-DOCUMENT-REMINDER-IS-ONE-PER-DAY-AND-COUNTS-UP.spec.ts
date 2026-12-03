import { plainTest as test, expect, listFor, msgs, invoiceOf, amountOf, day, TEMPLATE, signedInContext, openHome, BAD_TEXT } from './_support/notif';

// Manual: TC_IAN_041.
// READ ONLY. Checks the notifications that the earlier real UAT events (invoices raised, paid, rejected, withdrawn, ...) left in the notification centre of the two test accounts. Nothing is created or changed.
test("IAN-DATA-18-DOCUMENT-REMINDER-IS-ONE-PER-DAY-AND-COUNTS-UP The Supplier's document reminder is raised once a day and the \"pending for N day(s)\" number rises by one each day", async ({ browser }) => {
  const sup = await listFor(browser, 'supplier');
  const buy = await listFor(browser, 'buyer');
  const MB = (n: { notificationMessage: string }) => /MILTON BUYERS/.test(n.notificationMessage);
  const list = sup.all.filter((n) => n.notificationTemplateId === TEMPLATE.DOC_SIGN).sort((a, b) => a.createdDateTime.localeCompare(b.createdDateTime));
  expect(list.length).toBeGreaterThan(10);
  const days = list.map(day);
  expect(new Set(days).size, 'one reminder per day').toBe(days.length);
  const nums = list.map((n) => Number(n.notificationMessage.match(/for (\d+) day\(s\)/)?.[1]));
  for (let i = 1; i < nums.length; i++) expect(nums[i]).toBe(nums[i - 1] + 1);
});
