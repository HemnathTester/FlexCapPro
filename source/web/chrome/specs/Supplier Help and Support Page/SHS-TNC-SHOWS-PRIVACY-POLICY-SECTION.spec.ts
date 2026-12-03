import { test, expect, openHelp, topTab } from './_support/help';

// Manual: TC_TNC_02.
test('SHS-TNC-SHOWS-PRIVACY-POLICY-SECTION The Terms & Conditions tab also shows a separate Privacy Policy section with long read-only text', async ({ page }) => {
  await openHelp(page);
  await topTab(page, 'Terms & Conditions').click();
  const heading = page.getByText('Privacy Policy', { exact: true });
  await expect(heading).toBeVisible();
  await heading.scrollIntoViewIfNeeded();
  const text = await page.locator('body').innerText();
  const privacy = text.slice(text.indexOf('Privacy Policy') + 'Privacy Policy'.length);
  expect(privacy.trim().length, 'Privacy Policy section has long-form text').toBeGreaterThan(200);
});
