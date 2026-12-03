import { buyerTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: extra.
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-POLL-06-COUNT-FROM-THE-SERVER-IS-SHOWN-AS-IS The badge follows the unread count the server sends", async ({ page }) => {
  await mockList(page, listBody(notes(3), { notificationUnread: 7 }));
  await openHome(page, 'buyer');
  await expect.poll(() => badgeText(page)).toBe('7');
});
