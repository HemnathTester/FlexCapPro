import { buyerTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: TC_IAN_055.
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-READ-07-DOUBLE-CLICK-LOWERS-THE-BADGE-ONCE Double-clicking one notification lowers the badge by one, not two", async ({ page }) => {
  await mockList(page, listBody(notes(5)));
  await openHome(page, 'buyer');
  await openPanel(page);
  await items(page).nth(1).dblclick();
  await expect.poll(() => badgeText(page)).toBe('4');
});
