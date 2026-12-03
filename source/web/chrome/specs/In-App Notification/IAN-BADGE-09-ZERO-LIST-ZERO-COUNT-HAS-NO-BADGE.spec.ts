import { supplierTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: extra.
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-BADGE-09-ZERO-LIST-ZERO-COUNT-HAS-NO-BADGE A Supplier with no notifications has no badge", async ({ page }) => {
  await mockList(page, listBody([]));
  await openHome(page, 'supplier');
  await expect.poll(() => badgeText(page)).toBe('');
});
