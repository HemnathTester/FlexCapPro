import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, touch, valueOf } from './_support/wizard';

// Manual: TC_AS_NAME_03.
test("BE-WIZ-AS-NAME-03-SCRIPT-IN-AUTHORIZED-SIGNATORY-NAME-INERT A script in Authorized Signatory Name runs nothing and is never rendered as markup (it is stripped or rejected)", async ({ page }) => {
  const dialogs: string[] = [];
  const pageErrors: string[] = [];
  page.on('dialog', (d) => { dialogs.push(d.message()); void d.dismiss(); });
  page.on('pageerror', (e) => pageErrors.push(e.message));
  const w = await openWizardAt(page, 'as');
  await setValue(page, "name", "<script>alert(1)</script>");
  await touch(page, "name");
  await page.waitForTimeout(300);
  const shown = await valueOf(page, "name");
  const message = await errorText(page, "name");
  expect(!shown.includes('<script') || message !== '', `the script text must be stripped or rejected (field shows "${shown}", message "${message}")`).toBe(true);
  expect(await page.locator('script', { hasText: 'alert(1)' }).count(), 'no injected script element').toBe(0);
  expect(dialogs, 'no script may run').toEqual([]);
  expect(pageErrors, 'no page error').toEqual([]);
  expectNoWrites(w);
});
