import { test, expect, openAddEntity, fillAddEntity, addSubmit, addDialog, cards } from './_support/entity';

// Manual: TC_ADDENT_DUP_01 ("warn of a duplicate OR allow it by design: confirm with BA/Dev"). The pop-up only stores a draft in the browser (nothing reaches UAT),
// so submitting an existing name is safe. The scenario asserts the handling is clean either way; the observed behaviour is recorded in the report.
test('SE-ADDENT-DUP-01-DUPLICATE-BUSINESS-NAME-HANDLED Submitting a Business Name that already exists is handled cleanly (a duplicate warning, or accepted by design) with no error and nothing created', async ({ page }, testInfo) => {
  const pageErrors: string[] = [];
  const writes: string[] = [];
  page.on('pageerror', (e) => pageErrors.push(e.message));
  page.on('request', (r) => { if (r.method() !== 'GET' && /flexcappro/.test(r.url()) && !/onboarding-unmasked/.test(r.url())) writes.push(`${r.method()} ${r.url()}`); });
  await openAddEntity(page);
  const before = await cards(page).count();

  await fillAddEntity(page, { name: 'PRODUBAI AIRLINES', address: 'PO-47 Street, Haba Mall, 5th floor', city: 'Dubai', type: 'Supplier' });
  await addSubmit(page).click();
  await page.waitForTimeout(2000);
  const wizardOpened = /onBoarding/i.test(page.url());

  const warned = (await page.locator('.swal2-popup, .p-toast, .toast, [role=alert], .text-danger').allInnerTexts()).some((t) => /already|exist|duplicate/i.test(t));
  testInfo.annotations.push({ type: 'observed', description: warned ? 'duplicate name: warning shown' : 'duplicate name: accepted without any warning at this step' });
  expect(pageErrors, 'no uncaught error').toEqual([]);
  expect(await page.locator('body').innerText(), 'no raw technical error').not.toMatch(/stack|exception|<html/i);
  expect(writes, 'nothing is created in UAT by this step').toEqual([]);
  if (!warned) await expect(addDialog(page), 'accepted: the pop-up closes').toHaveCount(0);
  testInfo.annotations.push({ type: 'observed', description: wizardOpened ? 'after submit the onboarding wizard opened' : 'after submit the user stayed on the Entity list' });
  await page.goto('/entity');
  await expect(cards(page), 'the account still has the same entities').toHaveCount(before);
});
