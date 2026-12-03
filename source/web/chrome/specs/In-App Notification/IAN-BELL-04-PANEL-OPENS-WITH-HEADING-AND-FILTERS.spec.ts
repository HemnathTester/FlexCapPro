import { buyerTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: TC_IAN_054.
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-BELL-04-PANEL-OPENS-WITH-HEADING-AND-FILTERS Clicking the bell opens a panel titled Notifications with the All and Unread filters, All active", async ({ page }) => {
  await mockList(page, listBody(notes(5, 2)));
  await openHome(page, 'buyer');
  await openPanel(page);
  await expect(menu(page).getByText('Notifications', { exact: true })).toBeVisible();
  await expect(filterPill(page, 'All')).toHaveClass(/filterActive/);
  await expect(filterPill(page, 'Unread')).not.toHaveClass(/filterActive/);
});
