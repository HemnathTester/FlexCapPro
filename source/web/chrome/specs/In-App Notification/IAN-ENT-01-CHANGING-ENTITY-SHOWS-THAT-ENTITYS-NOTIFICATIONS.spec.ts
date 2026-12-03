import { buyerTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: TC_IAN_061.
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-ENT-01-CHANGING-ENTITY-SHOWS-THAT-ENTITYS-NOTIFICATIONS After switching to another entity the bell shows that entity's own notifications (none for Sydney)", async ({ page }) => {
  await openHome(page, 'buyer');
  await page.getByText('Change Entity').first().click();
  await page.locator('.entity-item', { hasText: 'Sydney' }).first().click();
  const yes = page.getByRole('button', { name: 'Yes' });
  if (await yes.count()) await yes.click();
  await page.waitForURL(/dashboard/, { timeout: 30000 });
  await expect(bellBox(page)).toBeVisible({ timeout: 30000 });
  await expect.poll(() => badgeText(page), { timeout: 30000 }).toBe('');
  await openPanel(page);
  await expect(items(page)).toHaveCount(0);
});
