import { buyerTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: TC_IAN_057.
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-READ-03-MARK-ALL-AS-READ-CLEARS-THE-BADGE Mark All as Read marks every notification read and clears the badge", async ({ page }) => {
  await mockList(page, listBody(notes(6, 1)));
  await openHome(page, 'buyer');
  await expect.poll(() => badgeText(page)).toBe('5');
  await openPanel(page);
  await menu(page).locator('#threeDots').hover();
  await markAllLink(page).click();
  await expect(unreadItems(page)).toHaveCount(0);
  await expect.poll(() => badgeText(page)).toBe('');
  expect(markCalls(page)).toEqual([{ notificationMarkAllAsRead: true }]);
});
