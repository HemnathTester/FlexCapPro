import { buyerTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: TC_IAN_055.
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-READ-06-SERVER-ERROR-KEEPS-THE-NOTIFICATION-UNREAD If marking as read fails on the server the notification stays unread and the badge does not drop", async ({ page }) => {
  await mockList(page, listBody(notes(4)));
  await answerMarkAsRead(page, 'fail');
  await openHome(page, 'buyer');
  await openPanel(page);
  await items(page).first().click();
  await expect(items(page).first()).toHaveClass(/unread-item/);
  await expect.poll(() => badgeText(page)).toBe('4');
});
