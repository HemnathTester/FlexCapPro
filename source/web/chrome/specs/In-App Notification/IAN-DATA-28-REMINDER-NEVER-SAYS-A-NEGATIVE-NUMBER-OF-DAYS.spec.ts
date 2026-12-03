import { plainTest as test, expect, listFor, msgs, TEMPLATE } from './_support/notif';

// Manual: TC_IAN_023, TC_IAN_062. KNOWN DEFECT KI-IAN-008 (Know Issues): the script asserts the correct behaviour and fails until it is fixed.
// READ ONLY. A reminder for an invoice that is already past its due date reads "is due in -30 day(s)" instead of saying it is overdue.
test('IAN-DATA-28-REMINDER-NEVER-SAYS-A-NEGATIVE-NUMBER-OF-DAYS An overdue-invoice reminder never reads "due in -N day(s)" @known-defect KI-IAN-008', async ({ browser }) => {
  const buy = await listFor(browser, 'buyer');
  const bad = msgs(buy, TEMPLATE.REMINDER).filter((n) => /in -\d+ day/.test(n.notificationMessage));
  expect(bad.map((n) => n.notificationMessage)).toEqual([]);
});
