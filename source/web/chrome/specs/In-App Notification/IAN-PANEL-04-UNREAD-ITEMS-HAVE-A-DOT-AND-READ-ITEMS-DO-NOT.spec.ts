import { buyerTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: TC_IAN_055.
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-PANEL-04-UNREAD-ITEMS-HAVE-A-DOT-AND-READ-ITEMS-DO-NOT Unread notifications are highlighted with a dot, read ones are not", async ({ page }) => {
  await mockList(page, listBody(notes(6, 2)));
  await openHome(page, 'buyer');
  await openPanel(page);
  await expect(unreadItems(page)).toHaveCount(4);
  await expect(menu(page).locator('li.notification-item i.bi-circle-fill')).toHaveCount(4);
  await expect(items(page).nth(0).locator('i.bi-circle-fill')).toHaveCount(0);
});
