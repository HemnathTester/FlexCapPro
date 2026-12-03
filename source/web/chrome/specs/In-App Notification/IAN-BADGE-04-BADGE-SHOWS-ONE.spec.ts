import { buyerTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: TC_IAN_053.
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-BADGE-04-BADGE-SHOWS-ONE One unread notification shows the number 1", async ({ page }) => {
  await mockList(page, listBody(notes(1, 0)));
  await openHome(page, 'buyer');
  await expect.poll(() => badgeText(page)).toBe('1');
});
