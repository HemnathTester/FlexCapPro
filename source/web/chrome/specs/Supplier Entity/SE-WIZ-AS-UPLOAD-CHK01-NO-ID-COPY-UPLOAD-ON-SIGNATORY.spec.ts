import { test, expect, openWizardAt, expectNoWrites, fld, file } from './_support/wizard';

// Manual: TC_AS_UPLOAD_CHK01.
test("SE-WIZ-AS-UPLOAD-CHK01-NO-ID-COPY-UPLOAD-ON-SIGNATORY The Authorized Signatory step has no ID Copy upload (so there is nothing to scan)", async ({ page }) => {
  // Manual: "confirm whether an ID Copy upload exists for the Authorized Signatory; if so apply the standard upload tests". LIVE: it does not exist.
  const w = await openWizardAt(page, 'as');
  await expect(fld(page, 'designation')).toBeVisible();
  expect(await page.locator('input[type=file]').count(), 'no file field on the Authorized Signatory step').toBe(0);
  expectNoWrites(w);
});
