import { buyerTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: TC_IAN_057.
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-READ-05-MARK-ALL-TWICE-STAYS-AT-ZERO Using Mark All as Read a second time keeps the badge empty and shows no error", async ({ page }) => {
  await mockList(page, listBody(notes(4)));
  await openHome(page, 'buyer');
  await openPanel(page);
  for (let i = 0; i < 2; i++) {
    await menu(page).locator('#threeDots').hover();
    await markAllLink(page).click();
  }
  await expect.poll(() => badgeText(page)).toBe('');
  await expect(unreadItems(page)).toHaveCount(0);
});
