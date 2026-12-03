import { test, expect, openSupport, openHelp, topTab, faqQuestions } from './_support/help';

// Edge: browser refresh and Back/Forward around the Help page.
test('BHS-NAV-REFRESH-AND-BACK-ON-HELP Refresh keeps the user signed in on Help; Back and Forward between Help and the Dashboard work', async ({ page }) => {
  await openSupport(page, 'Query Status');
  await page.reload();
  await expect(page).toHaveURL(/\/help$/);
  await expect(topTab(page, 'FAQ')).toHaveClass(/active/);
  await expect(faqQuestions(page)).toHaveCount(3);

  await page.locator('aside').getByText('Dashboard', { exact: true }).click();
  await expect(page).toHaveURL(/dashboard/);
  await page.goBack();
  await expect(page).toHaveURL(/\/help$/);
  await expect(faqQuestions(page)).toHaveCount(3);
  await page.goForward();
  await expect(page).toHaveURL(/dashboard/);

  // Direct entry by address while signed in.
  await openHelp(page);
  await expect(faqQuestions(page)).toHaveCount(3);
});
