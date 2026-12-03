import { buyerTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: page-wise.
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-PAGE-B09-BUYER-REFRESH-ON-DASHBOARD-KEEPS-THE-BELL The Buyer bell is still there after the Dashboard is refreshed", async ({ page }) => {
  await mockList(page, listBody(notes(3)));
  await openHome(page, 'buyer');
  await page.reload();
  await expect(bellBox(page)).toBeVisible({ timeout: 30000 });
  await expect.poll(() => badgeText(page)).toBe('3');
});
