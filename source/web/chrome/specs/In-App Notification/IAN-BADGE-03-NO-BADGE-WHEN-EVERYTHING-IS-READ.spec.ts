import { buyerTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: extra.
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-BADGE-03-NO-BADGE-WHEN-EVERYTHING-IS-READ No badge number is shown when all notifications are read", async ({ page }) => {
  await mockList(page, listBody(notes(3, 3)));
  await openHome(page, 'buyer');
  await expect.poll(() => badgeText(page)).toBe('');
});
