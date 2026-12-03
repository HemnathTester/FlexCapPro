import { test, expect, openUpload, blockWrites } from './_support/dash';
// Manual: extra (live-UI review 2026-10-21). Every data-changing request is blocked by the script.
test("BD-UPL-08-GENERATE-WITHOUT-A-FILE-IS-REFUSED Generate Payment File stays disabled with no file chosen and sends nothing", async ({ page }) => {
  const seen = await blockWrites(page);
  await openUpload(page);
  const generate = page.getByRole('button', { name: 'Generate Payment File' });
  await expect(generate, 'Generate Payment File cannot be pressed without a file').toBeDisabled();
  await generate.click({ force: true, timeout: 3000 }).catch(() => undefined);
  await page.waitForTimeout(1500);
  expect(seen, 'nothing was sent').toEqual([]);
});
