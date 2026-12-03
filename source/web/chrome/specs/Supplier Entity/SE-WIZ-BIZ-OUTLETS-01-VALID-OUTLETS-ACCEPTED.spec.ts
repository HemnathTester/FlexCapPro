import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, touch, valueOf } from './_support/wizard';

// New (live-UI review 2026-10-14): the Business Info step has a "Number of Entities" box that the manual suite does not cover.
test("SE-WIZ-BIZ-OUTLETS-01-VALID-OUTLETS-ACCEPTED A valid Number of Entities is accepted with no validation error", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await setValue(page, "numberOfOutlets", "10");
  await touch(page, "numberOfOutlets");
  expect(await valueOf(page, "numberOfOutlets"), 'the value is kept').toBe("10");
  expect(await errorText(page, "numberOfOutlets"), 'no validation message').toBe('');
  expectNoWrites(w);
});
