import { supplierTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: TC_IAN_054.
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-PANEL-03-SUPPLIER-LIST-IS-NEWEST-FIRST The Supplier notification centre lists the notifications newest first (same order as the server)", async ({ page }) => {
  const list = await realList(page, 'supplier');
  const api = list.data.notifications;
  expect(api.length).toBeGreaterThan(5);
  for (let i = 1; i < api.length; i++) expect(api[i - 1].createdDateTime >= api[i].createdDateTime, 'server order is newest first').toBe(true);
  await openPanel(page);
  await expect(items(page)).toHaveCount(api.length);
  for (let i = 0; i < 8; i++) await expect(items(page).nth(i)).toContainText(api[i].notificationMessage.slice(0, 40));
});
