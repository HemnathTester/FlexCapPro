import { test, expect, openSupport, topTab } from './_support/help';

// Regression: using Help (tabs, forms) must not affect the other sidebar menus, and Help still opens afterwards.
const MENUS: Array<[string, RegExp]> = [
  ['Suppliers', /\/freightForwarders\/clients/],
  ['Pay invoices', /\/freightForwarders\/payables/],
  ['Reports', /\/freightForwarders\/report/],
  ['Admin', /\/freightForwarders\/admin/],
  ['Entity', /\/entity/],
  ['Dashboard', /\/freightForwarders\/dashboard/],
];

test('BHS-NAV-OTHER-MENUS-UNAFFECTED After using Help every other sidebar menu still opens its page and Help can be opened again', async ({ page }) => {
  await openSupport(page, 'Raise Query');
  await page.locator('#subject').fill('Left unsent');

  for (const [menu, url] of MENUS) {
    await page.locator('aside').getByText(menu, { exact: true }).first().click();
    await expect(page, menu + ' menu').toHaveURL(url);
    await expect(page.locator('body')).not.toContainText(/something went wrong|internal server error|404/i);
  }

  await page.locator('aside').getByText('Help', { exact: true }).click();
  await expect(page).toHaveURL(/\/help$/);
  await expect(page.locator('aside a.nav-link.active')).toHaveText(/Help/);
  await expect(topTab(page, 'Support')).toBeVisible();
});
