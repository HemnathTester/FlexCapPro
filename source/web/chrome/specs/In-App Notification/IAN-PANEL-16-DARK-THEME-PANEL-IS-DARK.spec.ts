import { buyerTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: extra.
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-PANEL-16-DARK-THEME-PANEL-IS-DARK In the dark theme the notification panel uses the dark background", async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem('theme', 'dark'));
  await mockList(page, listBody(notes(3)));
  await openHome(page, 'buyer');
  await openPanel(page);
  await expect(page.locator('body')).toHaveClass(/dark-theme/);
  const bg = await menu(page).evaluate((el) => getComputedStyle(el).backgroundColor);
  expect(bg).not.toBe('rgb(255, 255, 255)');
});
