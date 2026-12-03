import { buyerTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: TC_IAN_057.
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-READ-04-MARK-ALL-LINK-APPEARS-ON-HOVER-OF-THE-MENU-ICON Mark All as Read is offered next to the three-dot icon of the panel", async ({ page }) => {
  await mockList(page, listBody(notes(3)));
  await openHome(page, 'buyer');
  await openPanel(page);
  await menu(page).locator('#threeDots').hover();
  await expect(markAllLink(page)).toBeVisible();
  await expect(markAllLink(page)).toHaveText('Mark All as Read');
});
