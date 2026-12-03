import { supplierTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: TC_IAN_061.
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-ENT-03-SUPPLIER-LIST-IS-REQUESTED-FOR-THE-SIGNED-IN-ENTITY-ONLY Every Supplier notification request carries the id of the signed-in entity and no other", async ({ page }) => {
  const urls: string[] = [];
  page.on('request', (r) => { if (/getNotificationList/.test(r.url())) urls.push(r.url()); });
  const list = await realList(page, 'supplier');
  await page.waitForTimeout(3000);
  const id = list.data.notifications[0].businessId;
  expect(urls.length).toBeGreaterThan(0);
  expect(urls.filter((u) => !new RegExp('businessId=' + id + '(&|$)').test(u))).toEqual([]);
});
