import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, touch, valueOf } from './_support/wizard';

// Manual: TC_AS_EMAIL_01.
test("BE-WIZ-AS-EMAIL-01-VALID-EMAIL-ACCEPTED A valid Email is accepted with no validation error", async ({ page }) => {
  const w = await openWizardAt(page, 'as');
  await setValue(page, "email", "rehan.airlines@rehanairlines.com");
  await touch(page, "email");
  expect(await valueOf(page, "email"), 'the value is kept').toBe("rehan.airlines@rehanairlines.com");
  expect(await errorText(page, "email"), 'no validation message').toBe('');
  expectNoWrites(w);
});
