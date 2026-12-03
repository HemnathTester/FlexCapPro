import { test, expect, BIG, openDetail } from './_support/supplier';
// Manual: extra (live-UI review 2026-10-21).
test("AS-DET-06-LICENCE-AND-TRN-ARE-MASKED-ON-THE-PROFILE The Commercial License Number and TRN Number are masked except the last four characters", async ({ page }) => {
  await openDetail(page, BIG);
  const text = (await page.locator('body').innerText()).replace(/\s+/g, ' ');
  expect(text).toMatch(/Commercial License Number\s*\*{4}\S{4}/);
  expect(text).toMatch(/TRN Number\s*\*{4}\S{4}/);
});
