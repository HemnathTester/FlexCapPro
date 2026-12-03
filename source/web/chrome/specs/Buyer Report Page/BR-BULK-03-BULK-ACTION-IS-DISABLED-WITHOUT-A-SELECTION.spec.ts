import { test, expect, openSaved, bulkAction } from './_support/report';

// Manual: TC_BULK_03.
test("BR-BULK-03-BULK-ACTION-IS-DISABLED-WITHOUT-A-SELECTION With nothing selected Bulk Action is greyed out and does not open", async ({ page }) => {
  await openSaved(page);
  for (const p of ['scheduled', 'saved'] as const) {
    const bulk = bulkAction(page, p);
    await expect(bulk, `${p} panel: greyed out`).toHaveCSS('opacity', '0.5');
    await bulk.click({ force: true });
    await page.waitForTimeout(500);
    expect(await page.locator('ul.dropdown-menu.shadow').count(), `${p} panel: no menu opens`).toBe(0);
  }
});
