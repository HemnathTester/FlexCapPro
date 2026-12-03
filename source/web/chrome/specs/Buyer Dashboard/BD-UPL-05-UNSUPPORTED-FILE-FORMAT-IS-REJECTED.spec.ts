import { test, expect, openUpload, blockWrites } from './_support/dash';
// Manual: TC_PAY_UPLOAD_05. Every data-changing request is blocked by the script, so nothing can be uploaded.
test("BD-UPL-05-UNSUPPORTED-FILE-FORMAT-IS-REJECTED A .txt file is refused with a message naming the allowed format and nothing is sent", async ({ page }) => {
  const seen = await blockWrites(page);
  await openUpload(page);
  await page.locator('input[type=file]').setInputFiles({ name: 'data.txt', mimeType: 'text/plain', buffer: Buffer.from('not a payment file') });
  await page.getByRole('button', { name: 'Generate Payment File' }).click().catch(() => undefined);
  await page.waitForTimeout(2500);
  const body = (await page.locator('body').innerText()).replace(/\s+/g, ' ');
  expect(body, 'a message about the allowed format').toMatch(/(only csv|csv file|not supported|invalid file|unsupported|allowed)/i);
  expect(seen, 'nothing was sent').toEqual([]);
});
