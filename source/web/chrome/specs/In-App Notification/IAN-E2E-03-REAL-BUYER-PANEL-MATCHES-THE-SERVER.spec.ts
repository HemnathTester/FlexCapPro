import { buyerTest as test, expect, realList, openPanel, items, unreadItems, badgeText, filterPill } from './_support/notif';

// Manual: TC_IAN_053, TC_IAN_054 (regression journey on the REAL Buyer list; read only, mark-as-read is answered locally).
test('IAN-E2E-03-REAL-BUYER-PANEL-MATCHES-THE-SERVER The real Buyer panel lists what the server sent, with the same unread count in the badge, the dots and the Unread filter', async ({ page }) => {
  const list = await realList(page, 'buyer');
  const d = list.data;
  await expect.poll(() => badgeText(page)).toBe(d.notificationUnread > 99 ? '99+' : String(d.notificationUnread));
  await openPanel(page);
  await expect(items(page)).toHaveCount(d.notifications.length);
  await expect(unreadItems(page)).toHaveCount(d.notificationUnread);
  await filterPill(page, 'Unread').click();
  await expect(items(page)).toHaveCount(d.notificationUnread);
});
