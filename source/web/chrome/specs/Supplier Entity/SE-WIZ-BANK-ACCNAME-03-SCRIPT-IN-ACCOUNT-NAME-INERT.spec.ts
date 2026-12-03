import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, touch, valueOf } from './_support/wizard';

// Manual: TC_BANK_ACCNAME_03.
test("SE-WIZ-BANK-ACCNAME-03-SCRIPT-IN-ACCOUNT-NAME-INERT A script in Account Name runs nothing and is never rendered as markup (it is stripped or rejected)", async ({ page }) => {
  const dialogs: string[] = [];
  const pageErrors: string[] = [];
  page.on('dialog', (d) => { dialogs.push(d.message()); void d.dismiss(); });
  page.on('pageerror', (e) => pageErrors.push(e.message));
  const w = await openWizardAt(page, 'bank');
  await setValue(page, "accountName", "<script>alert(1)</script>");
  await touch(page, "accountName");
  await page.waitForTimeout(300);
  const shown = await valueOf(page, "accountName");
  const message = await errorText(page, "accountName");
  expect(!shown.includes('<script') || message !== '', `the script text must be stripped or rejected (field shows "${shown}", message "${message}")`).toBe(true);
  expect(await page.locator('script', { hasText: 'alert(1)' }).count(), 'no injected script element').toBe(0);
  expect(dialogs, 'no script may run').toEqual([]);
  expect(pageErrors, 'no page error').toEqual([]);
  expectNoWrites(w);
});
