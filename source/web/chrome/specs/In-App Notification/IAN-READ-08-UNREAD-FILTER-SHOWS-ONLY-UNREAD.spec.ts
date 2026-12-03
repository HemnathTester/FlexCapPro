import { buyerTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: extra.
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-READ-08-UNREAD-FILTER-SHOWS-ONLY-UNREAD The Unread filter lists only the unread notifications", async ({ page }) => {
  await mockList(page, listBody(notes(6, 2)));
  await openHome(page, 'buyer');
  await openPanel(page);
  await filterPill(page, 'Unread').click();
  await expect(items(page)).toHaveCount(4);
  await expect(unreadItems(page)).toHaveCount(4);
  await expect(filterPill(page, 'Unread')).toHaveClass(/filterActive/);
});
