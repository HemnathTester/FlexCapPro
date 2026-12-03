import { test, expect, openHelp, topTab } from './_support/help';

// extra (page-level gap review 2026-10-21).
test("BHS-TNC-TERMS-COME-BEFORE-THE-PRIVACY-POLICY Terms & Conditions tab shows the headings Terms & Conditions and Privacy Policy in that order", async ({ page }) => {
  await openHelp(page);
  await topTab(page, 'Terms & Conditions').click();
  await expect(page.getByRole('heading', { name: 'Privacy Policy' })).toBeVisible();
  const heads = (await page.locator('h1, h2, h3, h4, h5, h6').allInnerTexts()).map((h) => h.trim()).filter(Boolean);
  expect(heads).toEqual(['Terms & Conditions', 'Privacy Policy']);
});
