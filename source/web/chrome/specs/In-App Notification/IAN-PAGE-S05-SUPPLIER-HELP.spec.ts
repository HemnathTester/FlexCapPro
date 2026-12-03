import { supplierTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: page-wise.
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-PAGE-S05-SUPPLIER-HELP On the Supplier \"Help\" page the bell shows the same badge and opens the same list", async ({ page }) => {
  await mockList(page, listBody(notes(3)));
  await openHome(page, 'supplier');
  await expect.poll(() => badgeText(page)).toBe('3');
  await goMenu(page, 'Help');
  await expect(page).toHaveURL(/help/);
  await expect(bellBox(page)).toBeVisible();
  await expect.poll(() => badgeText(page)).toBe('3');
  await openPanel(page);
  await expect(items(page)).toHaveCount(3);
});
