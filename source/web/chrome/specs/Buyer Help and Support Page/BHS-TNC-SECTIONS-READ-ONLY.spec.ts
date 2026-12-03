import { test, expect, openHelp, topTab } from './_support/help';

// Manual: TC_TNC_03 (sections shown: TC_TNC_01/02 have their own scenarios; scrolling: TC_TNC_05).
test('BHS-TNC-SECTIONS-READ-ONLY Terms & Conditions tab shows the Terms and the Privacy Policy as read-only text with no links, buttons or fields', async ({ page }) => {
  await openHelp(page);
  await topTab(page, 'Terms & Conditions').click();
  await expect(topTab(page, 'Terms & Conditions')).toHaveClass(/active/);
  await expect(page.getByText('Privacy Policy', { exact: true })).toBeVisible();

  const body = await page.locator('body').innerText();
  const afterTabs = body.slice(body.indexOf('Support') + 'Support'.length);
  expect(afterTabs, 'Terms & Conditions heading').toContain('Terms & Conditions');
  expect(afterTabs.length, 'long-form legal text is present').toBeGreaterThan(500);

  // The legal text block holds no links, buttons or fields.
  const interactive = await page.evaluate(() => {
    const heading = [...document.querySelectorAll('*')].find((e) => e.children.length === 0 && e.textContent?.trim() === 'Privacy Policy');
    let box: Element | null | undefined = heading;
    while (box && (box.textContent ?? '').length < 800) box = box.parentElement;
    return box ? box.querySelectorAll('a, button, input, textarea, select').length : -1;
  });
  expect(interactive, 'no interactive elements inside the legal text').toBe(0);
});
