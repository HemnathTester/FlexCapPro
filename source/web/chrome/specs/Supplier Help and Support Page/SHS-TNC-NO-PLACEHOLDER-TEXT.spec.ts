import { test, expect, openHelp, topTab } from './_support/help';

// Manual: TC_TNC_04. KNOWN DEFECT in UAT: both sections still show Lorem Ipsum placeholder text. Must be replaced before release.
test('SHS-TNC-NO-PLACEHOLDER-TEXT Terms & Conditions and Privacy Policy show real legal text, not Lorem Ipsum placeholder @known-defect', async ({ page }) => {
  await openHelp(page);
  await topTab(page, 'Terms & Conditions').click();
  await expect(page.getByText('Privacy Policy', { exact: true })).toBeVisible();
  const text = await page.locator('body').innerText();
  expect(text, 'placeholder text must not ship').not.toMatch(/lorem ipsum/i);
});
