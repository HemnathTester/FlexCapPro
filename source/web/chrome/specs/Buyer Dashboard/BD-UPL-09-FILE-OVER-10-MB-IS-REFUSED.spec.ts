import { test, expect, openUpload, blockWrites } from './_support/dash';
// Manual: extra (live-UI review 2026-10-21). Every data-changing request is blocked by the script.
test("BD-UPL-09-FILE-OVER-10-MB-IS-REFUSED A CSV above the 10 MB limit is refused with a message and nothing is sent", async ({ page }) => {
  const seen = await blockWrites(page);
  await openUpload(page);
  await page.locator('input[type=file]').setInputFiles({ name: 'big.csv', mimeType: 'text/csv', buffer: Buffer.alloc(11 * 1024 * 1024, 'a') });
  await page.getByRole('button', { name: 'Generate Payment File' }).click().catch(() => undefined);
  await page.waitForTimeout(2500);
  const body = (await page.locator('body').innerText()).replace(/\s+/g, ' ');
  expect(body, 'a message about the size').toMatch(/10 ?mb|too large|size|exceed/i);
  expect(seen).toEqual([]);
});
