import { supplierTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: page-wise. KNOWN DEFECT KI-IAN-001 (Know Issues): the script asserts the correct behaviour and fails until it is fixed.
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-PAGE-S07-SUPPLIER-REFRESH-ON-INVOICE-KEEPS-THE-BELL The Supplier bell is still there after the \"Invoice\" page is refreshed @known-defect KI-IAN-001", async ({ page }) => {
  await mockList(page, listBody(notes(3)));
  await openHome(page, 'supplier');
  await goMenu(page, 'Invoice');
  await expect(page).toHaveURL(/invoice/);
  await page.reload();
  await expect(page).toHaveURL(/invoice/);
  await expect(bellBox(page), 'the bell disappears after a refresh away from the dashboard').toBeVisible({ timeout: 20000 });
});
