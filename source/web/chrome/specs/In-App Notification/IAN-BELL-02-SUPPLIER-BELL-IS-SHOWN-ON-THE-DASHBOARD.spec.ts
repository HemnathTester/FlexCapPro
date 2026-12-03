import { supplierTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: TC_IAN_053 (precondition).
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-BELL-02-SUPPLIER-BELL-IS-SHOWN-ON-THE-DASHBOARD The notification bell is shown in the header of the Supplier dashboard", async ({ page }) => {
  await openHome(page, 'supplier');
  await expect(bellBox(page).locator('img[alt=notification]')).toBeVisible();
});
