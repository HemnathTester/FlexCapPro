import { buyerTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: extra.
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-BADGE-07-BADGE-COUNTS-ONLY-UNREAD 10 notifications of which 4 are read show 6", async ({ page }) => {
  await mockList(page, listBody(notes(10, 4)));
  await openHome(page, 'buyer');
  await expect.poll(() => badgeText(page)).toBe('6');
});
