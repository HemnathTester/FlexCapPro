import { test, expect, openPayables, PAY_COLUMNS } from './_support/dash';
// Manual: TC_PAY_COLS_01.
test("BD-PAY-05-GRID-HAS-THE-DOCUMENTED-COLUMNS-AND-SCROLLS-SIDEWAYS The grid has the 17 documented columns in order and can be scrolled sideways", async ({ page }) => {
  await openPayables(page);
  const heads = (await page.locator('table th').allInnerTexts()).map((h) => h.replace(/\s+/g, ' ').trim()).filter(Boolean);
  expect(heads).toEqual([...PAY_COLUMNS, 'Action']);
  const moved = await page.locator('table').first().evaluate((t) => { let el: HTMLElement | null = t as HTMLElement; while (el && el.scrollWidth <= el.clientWidth + 5) el = el.parentElement; if (!el) return -1; el.scrollLeft = 400; return el.scrollLeft; });
  expect(moved, 'the grid scrolls sideways').toBeGreaterThan(0);
});
