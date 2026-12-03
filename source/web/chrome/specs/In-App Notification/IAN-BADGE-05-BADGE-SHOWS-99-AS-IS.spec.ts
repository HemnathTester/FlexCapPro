import { buyerTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: extra.
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-BADGE-05-BADGE-SHOWS-99-AS-IS Exactly 99 unread shows 99 (the upper limit of the plain number)", async ({ page }) => {
  await mockList(page, listBody(notes(99, 0)));
  await openHome(page, 'buyer');
  await expect.poll(() => badgeText(page)).toBe('99');
});
