import { test, expect, SHARED, openDetail } from './_support/supplier';
// Manual: extra (page-level gap review 2026-10-21).
test("AS-DET-13-MISSING-CITY-SHOWS-A-DASH-ON-THE-PROFILE A supplier created without a City shows \"-\" for City on the profile", async ({ page }) => {
  await openDetail(page, SHARED);
  expect((await page.locator('body').innerText()).replace(/\s+/g, ' ')).toMatch(/City\s*-/);
});
