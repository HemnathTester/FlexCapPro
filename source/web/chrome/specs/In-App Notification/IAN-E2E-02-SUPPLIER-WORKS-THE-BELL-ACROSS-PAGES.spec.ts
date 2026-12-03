import { supplierTest as test, expect, openHome, openPanel, items, unreadItems, badgeText, bellBox, menu, filterPill, markAllLink, statefulServer, notes, goMenu } from './_support/notif';

// Manual: TC_IAN_053, TC_IAN_055 (regression journey). Server answered locally (stateful), UAT data is never changed.
test('IAN-E2E-02-SUPPLIER-WORKS-THE-BELL-ACROSS-PAGES A Supplier reads a notification on the Dashboard and sees the lower badge on the Invoice and Reports pages', async ({ page }) => {
  await statefulServer(page, notes(5));
  await openHome(page, 'supplier');
  await expect.poll(() => badgeText(page)).toBe('5');
  await openPanel(page);
  await items(page).nth(2).click();
  await expect.poll(() => badgeText(page)).toBe('4');
  await goMenu(page, 'Invoice');
  await expect.poll(() => badgeText(page)).toBe('4');
  await goMenu(page, 'Reports');
  await expect.poll(() => badgeText(page)).toBe('4');
  await openPanel(page);
  await expect(unreadItems(page)).toHaveCount(4);
});
