import { test, expect, openEntity } from './_support/entity';

// Manual: TC_ENT_NAV_01.
test('BE-ENT-NAV-01-ENTITY-MENU-IS-ACTIVE On the Entity page the Entity item in the left menu is highlighted as the active module', async ({ page }) => {
  await openEntity(page);
  await expect(page.locator('aside a.nav-link.active')).toHaveCount(1);
  await expect(page.locator('aside a.nav-link.active')).toHaveText(/Entity/);
  await expect(page.locator('aside a.nav-link', { hasText: 'Dashboard' })).not.toHaveClass(/active/);
});
