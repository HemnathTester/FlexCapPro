import { test, expect, openHelp, topTab } from './_support/help';

// Manual: TC_TNC_01.
test('BHS-TNC-SHOWS-TERMS-SECTION The Terms & Conditions tab shows a Terms & Conditions section as long read-only text', async ({ page }) => {
  await openHelp(page);
  await topTab(page, 'Terms & Conditions').click();
  await expect(topTab(page, 'Terms & Conditions')).toHaveClass(/active/);
  const text = await page.locator('body').innerText();
  const afterTabs = text.slice(text.indexOf('Support') + 'Support'.length);
  expect(afterTabs).toContain('Terms & Conditions');
  const terms = afterTabs.slice(afterTabs.indexOf('Terms & Conditions'), afterTabs.indexOf('Privacy Policy'));
  expect(terms.length, 'Terms section has long-form text').toBeGreaterThan(200);
});
