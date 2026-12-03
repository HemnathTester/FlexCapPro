import { test, expect, openAddEntity, fillAddEntity, addSubmit, addDialog, cards } from './_support/entity';

// New (live-UI review 2026-10-14). Submitting the pop-up with Business Type = Buyer must start something: the onboarding wizard (as it does for Supplier) or a new card on the list.
// LIVE: the browser draft is stored with businessRole BUYER and the pop-up closes, but nothing opens and no card appears. KNOWN DEFECT (see KI-SE-008).
// Nothing is created in UAT: the submit only stores a draft in the browser session.
test('SE-ADDENT-TYPE-03-BUYER-SUBMIT-STARTS-ONBOARDING Submitting the Add New Entity pop-up as a Buyer opens the onboarding wizard or adds the entity to the list @known-defect', async ({ page }) => {
  const writes: string[] = [];
  page.on('request', (r) => { if (r.method() !== 'GET' && /flexcappro/.test(r.url())) writes.push(`${r.method()} ${r.url()}`); });
  await openAddEntity(page);
  const before = await cards(page).count();
  await fillAddEntity(page, { name: 'QA AUTOMATION BUYER 01', address: 'PO-56 STREET, GYNE BUILDING', city: 'DUBAI', type: 'Buyer' });
  await addSubmit(page).click();
  await expect(addDialog(page)).toHaveCount(0);
  await page.waitForTimeout(6000);
  const draft = await page.evaluate(() => sessionStorage.getItem('newEntityDraft'));
  if (draft) expect.soft(JSON.parse(draft).businessRole, 'the draft carries the chosen type').toBe('BUYER');
  const started = /onBoarding/i.test(page.url()) || (await cards(page).count()) > before;
  expect(started, `after a Buyer submit the user is taken into onboarding or sees the new entity (url: ${page.url()})`).toBe(true);
  expect(writes.filter((w) => !/\/auth\/secure\/|refresh|log/i.test(w)), 'nothing is created on the server by the pop-up').toEqual([]);
});
