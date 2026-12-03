import { buyerTest as test, expect, openHome, openPanel, items, unreadItems, badgeText, bellBox, menu, filterPill, markAllLink, statefulServer, notes, goMenu } from './_support/notif';

// Manual: TC_IAN_053, TC_IAN_054, TC_IAN_055, TC_IAN_057 (regression journey). Server answered locally (stateful), UAT data is never changed.
test('IAN-E2E-01-BUYER-READS-FILTERS-AND-CLEARS-NOTIFICATIONS A Buyer sees the badge, filters Unread, reads one, marks the rest read and the state survives a refresh', async ({ page }) => {
  await statefulServer(page, notes(8, 2));
  await openHome(page, 'buyer');
  await expect.poll(() => badgeText(page)).toBe('6');
  await openPanel(page);
  await filterPill(page, 'Unread').click();
  await expect(items(page)).toHaveCount(6);
  await items(page).first().click();
  await expect.poll(() => badgeText(page)).toBe('5');
  await menu(page).locator('#threeDots').hover();
  await markAllLink(page).click();
  await expect.poll(() => badgeText(page)).toBe('');
  await page.reload();
  await expect(bellBox(page)).toBeVisible({ timeout: 30000 });
  await openPanel(page);
  await expect(items(page)).toHaveCount(8);
  await expect(unreadItems(page)).toHaveCount(0);
});
