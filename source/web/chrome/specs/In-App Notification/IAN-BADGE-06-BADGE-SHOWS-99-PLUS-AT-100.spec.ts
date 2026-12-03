import { buyerTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: extra.
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-BADGE-06-BADGE-SHOWS-99-PLUS-AT-100 100 unread shows 99+", async ({ page }) => {
  await mockList(page, listBody(notes(100, 0)));
  await openHome(page, 'buyer');
  await expect.poll(() => badgeText(page)).toBe('99+');
});
