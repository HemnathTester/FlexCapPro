import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, touch, valueOf } from './_support/wizard';

// Manual: TC_BIZ_WEB_01.
test("SE-WIZ-BIZ-WEB-01-VALID-WEBSITE-ADDRESS-ACCEPTED A valid Website Address is accepted with no validation error", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await setValue(page, "websiteAddress", "www.rehanairlines.com");
  await touch(page, "websiteAddress");
  expect(await valueOf(page, "websiteAddress"), 'the value is kept').toBe("www.rehanairlines.com");
  expect(await errorText(page, "websiteAddress"), 'no validation message').toBe('');
  expectNoWrites(w);
});
