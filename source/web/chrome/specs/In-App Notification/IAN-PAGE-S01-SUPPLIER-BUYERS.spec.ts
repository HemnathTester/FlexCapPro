import { supplierTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: page-wise.
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-PAGE-S01-SUPPLIER-BUYERS On the Supplier \"Buyers\" page the bell shows the same badge and opens the same list", async ({ page }) => {
  await mockList(page, listBody(notes(7)));
  await openHome(page, 'supplier');
  await expect.poll(() => badgeText(page)).toBe('7');
  await goMenu(page, 'Buyers');
  await expect(page).toHaveURL(/clients/);
  await expect(bellBox(page)).toBeVisible();
  await expect.poll(() => badgeText(page)).toBe('7');
  await openPanel(page);
  await expect(items(page)).toHaveCount(7);
});
