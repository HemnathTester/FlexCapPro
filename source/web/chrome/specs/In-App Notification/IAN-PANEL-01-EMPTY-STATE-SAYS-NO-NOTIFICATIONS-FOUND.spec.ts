import { buyerTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: extra. KNOWN DEFECT KI-IAN-010 (Know Issues): the script asserts the correct behaviour and fails until it is fixed.
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-PANEL-01-EMPTY-STATE-SAYS-NO-NOTIFICATIONS-FOUND With no notifications the panel says \"No Notifications Found\" @known-defect KI-IAN-010", async ({ page }) => {
  await mockList(page, listBody([]));
  await openHome(page, 'buyer');
  await openPanel(page);
  await expect(emptyText(page)).toBeVisible();
  await expect(items(page)).toHaveCount(0);
});
