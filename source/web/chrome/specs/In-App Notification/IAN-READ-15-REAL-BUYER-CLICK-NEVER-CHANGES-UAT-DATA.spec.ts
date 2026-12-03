import { buyerTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: extra.
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-READ-15-REAL-BUYER-CLICK-NEVER-CHANGES-UAT-DATA Guard: a click on a real notification only sends the mark-as-read call to the local answer", async ({ page }) => {
  const list = await realList(page, 'buyer');
  await openPanel(page);
  await items(page).first().click();
  await page.waitForTimeout(500);
  expect(markCalls(page)).toHaveLength(1);
  expect(markCalls(page)[0]).toMatchObject({ notificationMarkAllAsRead: false, notificationIds: [list.data.notifications[0].id] });
});
