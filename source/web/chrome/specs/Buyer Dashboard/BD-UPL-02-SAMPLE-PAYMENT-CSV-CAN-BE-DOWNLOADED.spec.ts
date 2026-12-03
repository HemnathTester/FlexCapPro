import { test, expect, openUpload } from './_support/dash';
// Manual: TC_PAY_UPLOAD_02. Only a file is downloaded; nothing is sent.
test("BD-UPL-02-SAMPLE-PAYMENT-CSV-CAN-BE-DOWNLOADED The sample payment CSV downloads and has a header row (the sample holds the header only)", async ({ page }) => {
  await openUpload(page);
  const [download] = await Promise.all([page.waitForEvent('download', { timeout: 20000 }), page.getByText('Click here to download sample format Payment CSV file').click()]);
  expect(download.suggestedFilename()).toMatch(/\.csv$/i);
  const text = (await import('node:fs')).readFileSync((await download.path())!, 'utf8');
  const header = text.split(/\r?\n/)[0];
  expect(header.split(',').length, 'header: ' + header).toBeGreaterThan(2);
  test.info().annotations.push({ type: 'observed', description: 'the sample file holds the header row only: ' + header });
});
