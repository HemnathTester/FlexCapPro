import { buyerTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: extra.
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-PANEL-13-LOAD-MORE-IS-HIDDEN-WHEN-THERE-IS-ONE-PAGE Load More is not shown when the server returns everything in one page", async ({ page }) => {
  await mockList(page, listBody(notes(8)));
  await openHome(page, 'buyer');
  await openPanel(page);
  await expect(menu(page).getByRole('button', { name: 'Load More' })).toHaveCount(0);
});
