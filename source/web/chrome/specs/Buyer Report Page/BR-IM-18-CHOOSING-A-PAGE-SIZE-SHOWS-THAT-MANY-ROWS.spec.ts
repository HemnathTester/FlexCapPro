import { test, expect, pageSize, openInvoiceMaster } from './_support/report';

// Manual: extra (live-UI review 2026-10-17). VERIFIED 2026-10-17: the label changes to "Showing 1 to 100 of 1201" but the table keeps 10 rows (waited 5 seconds).
test("BR-IM-18-CHOOSING-A-PAGE-SIZE-SHOWS-THAT-MANY-ROWS Choosing 20, 50 or 100 per page shows that many invoice rows @known-defect", async ({ page }) => {
  await openInvoiceMaster(page);
  const seen: Record<string, number> = {};
  for (const size of ['20', '50', '100']) {
    await pageSize(page).selectOption(size);
    await page.waitForTimeout(3500);
    seen[size] = await page.locator('table tbody tr').count();
  }
  test.info().annotations.push({ type: 'observed', description: 'rows shown per chosen size: ' + JSON.stringify(seen) });
  expect(seen).toEqual({ '20': 20, '50': 50, '100': 100 });
});
