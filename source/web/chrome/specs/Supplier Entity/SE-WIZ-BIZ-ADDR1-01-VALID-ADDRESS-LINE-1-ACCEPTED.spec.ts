import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, touch, valueOf } from './_support/wizard';

// Manual: TC_BIZ_ADDR1_01.
test("SE-WIZ-BIZ-ADDR1-01-VALID-ADDRESS-LINE-1-ACCEPTED A valid Address Line 1 is accepted with no validation error", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await setValue(page, "address1", "PO-47 Street, Haba Mall, 5th floor");
  await touch(page, "address1");
  expect(await valueOf(page, "address1"), 'the value is kept').toBe("PO-47 Street, Haba Mall, 5th floor");
  expect(await errorText(page, "address1"), 'no validation message').toBe('');
  expectNoWrites(w);
});
