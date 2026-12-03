import { buyerTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: extra.
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-POLL-03-LIST-ERROR-DOES-NOT-BREAK-THE-PAGE If the notification list fails (HTTP 500) the page keeps working and shows no badge", async ({ page }) => {
  await mockList(page, () => 500);
  await openHome(page, 'buyer');
  await expect.poll(() => badgeText(page)).toBe('');
  await goMenu(page, 'Help');
  await expect(page).toHaveURL(/help/);
  await openPanel(page);
  await expect(menu(page)).not.toContainText(BAD_TEXT);
});
