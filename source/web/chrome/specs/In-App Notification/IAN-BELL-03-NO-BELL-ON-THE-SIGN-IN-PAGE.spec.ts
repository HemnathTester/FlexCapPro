import { plainTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: extra.
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-BELL-03-NO-BELL-ON-THE-SIGN-IN-PAGE The sign-in page (signed out) has no notification bell", async ({ page }) => {
  await page.goto('/signin');
  await expect(page.locator('#emailInput')).toBeVisible();
  await expect(page.locator('.notification-container')).toHaveCount(0);
});
