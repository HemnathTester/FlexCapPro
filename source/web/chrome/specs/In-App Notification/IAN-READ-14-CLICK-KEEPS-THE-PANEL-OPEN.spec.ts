import { buyerTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: TC_IAN_055.
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-READ-14-CLICK-KEEPS-THE-PANEL-OPEN Clicking a notification keeps the panel open so several can be read in a row", async ({ page }) => {
  await mockList(page, listBody(notes(4)));
  await openHome(page, 'buyer');
  await openPanel(page);
  await items(page).nth(0).click();
  await items(page).nth(1).click();
  await expect(menu(page)).toBeVisible();
  await expect.poll(() => badgeText(page)).toBe('2');
});
