import { buyerTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: TC_IAN_056. KNOWN DEFECT KI-IAN-002 (Know Issues): the script asserts the correct behaviour and fails until it is fixed.
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-READ-13-CLICKING-A-NOTIFICATION-OPENS-ITS-RECORD Clicking a notification takes the user to the record it is about (deep link) @known-defect KI-IAN-002", async ({ page }) => {
  const list = await realList(page, 'buyer');
  const first = list.data.notifications.find((n) => /invoice/i.test(n.notificationMessage))!;
  await openPanel(page);
  await items(page).filter({ hasText: first.notificationMessage.slice(0, 45) }).first().click();
  await page.waitForTimeout(3000);
  expect(page.url(), 'the click should navigate to the invoice / record, not stay on the dashboard').not.toMatch(/\/dashboard/);
});
