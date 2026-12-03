import { test, expect, openHelp, openSupport, subjectBox } from './_support/help';

// extra (page-level gap review 2026-10-21).
test("BHS-RESP-HELP-AND-RAISE-QUERY-FIT-A-PHONE-SCREEN On a 390 x 844 screen the Help page and the Raise Query form do not scroll sideways", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const fits = () => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
  await openHelp(page);
  expect(await fits(), 'Help (FAQ)').toBe(true);
  await openSupport(page, 'Raise Query');
  await expect(subjectBox(page)).toBeVisible();
  expect(await fits(), 'Raise Query').toBe(true);
});
