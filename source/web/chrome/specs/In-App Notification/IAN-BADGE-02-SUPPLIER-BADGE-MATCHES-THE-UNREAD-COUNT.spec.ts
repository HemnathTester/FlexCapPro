import { supplierTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: TC_IAN_053.
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-BADGE-02-SUPPLIER-BADGE-MATCHES-THE-UNREAD-COUNT The Supplier badge shows the unread count from the server (99+ above 99)", async ({ page }) => {
  const list = await realList(page, 'supplier');
  const unread = list.data.notificationUnread;
  const want = unread === 0 ? '' : unread > 99 ? '99+' : String(unread);
  await expect.poll(() => badgeText(page)).toBe(want);
});
