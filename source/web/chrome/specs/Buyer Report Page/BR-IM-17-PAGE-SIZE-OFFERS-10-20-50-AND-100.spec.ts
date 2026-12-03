import { test, expect, pageSize, openInvoiceMaster } from './_support/report';

// Manual: extra (live-UI review 2026-10-17).
test("BR-IM-17-PAGE-SIZE-OFFERS-10-20-50-AND-100 The page-size box offers 10, 20, 50 and 100 and starts on 10", async ({ page }) => {
  await openInvoiceMaster(page);
  const options = await pageSize(page).locator('option').allInnerTexts();
  expect(options.map((o) => o.trim())).toEqual(['10', '20', '50', '100']);
  await expect(pageSize(page)).toHaveValue(/10/);
});
