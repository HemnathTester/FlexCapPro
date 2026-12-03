import { buyerTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: extra.
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-POLL-05-SLOW-LIST-DOES-NOT-BLOCK-THE-PAGE A slow list (6 seconds) does not block the bell or the menu", async ({ page }) => {
  await mockList(page, listBody(notes(3)), { delayMs: 6000 });
  await openHome(page, 'buyer');
  await goMenu(page, 'Help');
  await expect(page).toHaveURL(/help/);
  await expect.poll(() => badgeText(page), { timeout: 30000 }).toBe('3');
});
