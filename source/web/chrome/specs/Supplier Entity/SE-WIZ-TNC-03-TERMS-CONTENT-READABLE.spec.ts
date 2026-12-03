import { test, expect, openWizardAt, expectNoWrites } from './_support/wizard';

// Manual: TC_TNC_03.
test("SE-WIZ-TNC-03-TERMS-CONTENT-READABLE The Terms & Conditions and Privacy Policy content opens and is readable", async ({ page }) => {
  const w = await openWizardAt(page, 'review');
  for (const name of ['Terms & Conditions', 'Privacy Policy']) {
    const opened = page.context().waitForEvent('page', { timeout: 10000 });
    await page.getByRole('link', { name }).click();
    const tab = await opened;
    await tab.waitForLoadState('domcontentloaded');
    await tab.waitForTimeout(1500);
    const text = await tab.locator('body').innerText();
    expect(text.length, name + ' text is shown in a new tab').toBeGreaterThan(300);
    expect(text, name + ' is real text, not a placeholder').not.toMatch(/lorem ipsum/i);
    await tab.close();
  }
  expectNoWrites(w);
});
