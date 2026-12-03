import { test, expect, dashboardToHelp, topTab } from './_support/help';

// Manual: TC_E2E_02. Dashboard -> Help -> Terms & Conditions tab -> Terms and Privacy Policy text displayed.
test('BHS-E2E-REVIEW-LEGAL-TERMS From the Dashboard a user opens Help, then Terms & Conditions, and sees the Terms and the Privacy Policy text', async ({ page }) => {
  await dashboardToHelp(page);
  await topTab(page, 'Terms & Conditions').click();
  await expect(page.getByText('Privacy Policy', { exact: true })).toBeVisible();
  const text = await page.locator('body').innerText();
  expect(text.slice(text.indexOf('Support') + 7).length, 'legal text is displayed').toBeGreaterThan(500);
});
