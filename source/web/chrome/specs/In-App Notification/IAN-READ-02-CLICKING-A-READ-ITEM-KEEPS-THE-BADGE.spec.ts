import { buyerTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: TC_IAN_055.
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-READ-02-CLICKING-A-READ-ITEM-KEEPS-THE-BADGE Clicking an already read notification does not change the badge", async ({ page }) => {
  await mockList(page, listBody(notes(5, 2)));
  await openHome(page, 'buyer');
  await expect.poll(() => badgeText(page)).toBe('3');
  await openPanel(page);
  await items(page).first().click();
  await expect(items(page).first()).not.toHaveClass(/unread-item/);
  await expect.poll(() => badgeText(page)).toBe('3');
});
