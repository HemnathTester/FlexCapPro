import { test, expect, openEntity } from './_support/entity';

// New (UI gap review 2026-10-14). UI ground truth captured 2026-10-14.
test("SE-ENT-HDR-01-PAGE-HEADER-AND-SIDEBAR-SHOW-CONTEXT The Entity page header shows the page name, the Add Entity button and the currency, and the sidebar shows the signed-in entity with Change Entity", async ({ page }) => {
  await openEntity(page);
  await expect(page.locator('header, .breadcrumb, .page-title').first()).toContainText('Entity');
  await expect(page.locator('button', { hasText: 'Add Entity' }).first()).toBeVisible();
  await expect(page.locator('button', { hasText: 'AED' }).first(), 'currency in the header').toBeVisible();
  await expect(page.locator('aside')).toContainText('Change Entity');
  await expect(page.locator('aside')).toContainText('PRODUBAI AIRLINES');
  expect(await page.title()).toBe('FlexCapPro');
});
