import { buyerTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: TC_IAN_055.
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-READ-01-CLICK-MARKS-READ-AND-LOWERS-THE-BADGE Clicking an unread notification marks it read and the badge drops by one", async ({ page }) => {
  await mockList(page, listBody(notes(5)));
  await openHome(page, 'buyer');
  await expect.poll(() => badgeText(page)).toBe('5');
  await openPanel(page);
  await items(page).first().click();
  await expect(items(page).first()).not.toHaveClass(/unread-item/);
  await expect(items(page).first().locator('i.bi-circle-fill')).toHaveCount(0);
  await expect.poll(() => badgeText(page)).toBe('4');
  expect(markCalls(page)).toEqual([{ notificationMarkAllAsRead: false, notificationIds: [800000] }]);
});
