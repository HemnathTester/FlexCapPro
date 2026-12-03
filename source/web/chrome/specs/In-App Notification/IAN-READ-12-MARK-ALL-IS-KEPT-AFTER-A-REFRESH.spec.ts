import { buyerTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: TC_IAN_057.
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-READ-12-MARK-ALL-IS-KEPT-AFTER-A-REFRESH Mark All as Read is still in effect after the page is reloaded", async ({ page }) => {
  await statefulServer(page, notes(5));
  await openHome(page, 'buyer');
  await openPanel(page);
  await menu(page).locator('#threeDots').hover();
  await markAllLink(page).click();
  await expect.poll(() => badgeText(page)).toBe('');
  await page.reload();
  await expect(bellBox(page)).toBeVisible({ timeout: 30000 });
  await openPanel(page);
  await expect(unreadItems(page)).toHaveCount(0);
  await expect.poll(() => badgeText(page)).toBe('');
});
