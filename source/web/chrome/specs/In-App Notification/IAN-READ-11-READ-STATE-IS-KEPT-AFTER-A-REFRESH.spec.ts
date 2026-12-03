import { buyerTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: TC_IAN_055.
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-READ-11-READ-STATE-IS-KEPT-AFTER-A-REFRESH A notification marked read stays read after the page is reloaded", async ({ page }) => {
  const server = await statefulServer(page, notes(5));
  await openHome(page, 'buyer');
  await openPanel(page);
  await items(page).first().click();
  await expect.poll(() => badgeText(page)).toBe('4');
  await page.reload();
  await expect(bellBox(page)).toBeVisible({ timeout: 30000 });
  await expect.poll(() => badgeText(page)).toBe('4');
  await openPanel(page);
  await expect(items(page).first()).not.toHaveClass(/unread-item/);
  expect(server.notes.filter((n) => !n.messageViewed)).toHaveLength(4);
});
