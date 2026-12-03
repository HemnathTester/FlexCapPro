import { buyerTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: extra.
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-PANEL-08-MANY-NOTIFICATIONS-SCROLL-INSIDE-THE-PANEL With many notifications the panel keeps a fixed height and scrolls; every item can be reached", async ({ page }) => {
  await mockList(page, listBody(notes(120)));
  await openHome(page, 'buyer');
  await openPanel(page);
  await expect(items(page)).toHaveCount(120);
  const box = menu(page).locator('.notification-scroll');
  const dims = await box.evaluate((el) => ({ h: el.clientHeight, sh: el.scrollHeight }));
  expect(dims.h).toBeLessThanOrEqual(300);
  expect(dims.sh).toBeGreaterThan(dims.h);
  await items(page).last().scrollIntoViewIfNeeded();
  await expect(items(page).last()).toBeInViewport();
});
