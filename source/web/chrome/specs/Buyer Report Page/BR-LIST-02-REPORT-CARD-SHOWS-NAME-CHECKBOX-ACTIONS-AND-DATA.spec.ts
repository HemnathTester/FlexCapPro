import { test, expect, openSaved, card, iconsOf, openPreview } from './_support/report';

// Manual: TC_SAVEDLIST_02.
test("BR-LIST-02-REPORT-CARD-SHOWS-NAME-CHECKBOX-ACTIONS-AND-DATA Each saved report card shows its name, a selection checkbox, the Schedule and Delete icons and, when opened, Business Name, Email and Invoice Number data", async ({ page, qa }) => {
  const [n] = await qa.make(1);
  await openSaved(page);
  const c = card(page, n);
  await expect(c.locator('.report-card-title')).toHaveText(n);
  await expect(c.locator('.report-title-section i').first(), 'selection checkbox').toBeVisible();
  expect((await iconsOf(c)).sort(), 'action icons').toEqual(['Delete', 'Schedule']);
  await openPreview(c);
  const heads = (await c.locator('th').allInnerTexts()).map((h) => h.trim());
  for (const h of ['Businessname', 'Email', 'Invoicenumber']) expect(heads, `column ${h}`).toContain(h);
  const firstRow = (await c.locator('tbody tr').filter({ has: page.locator('td') }).first().locator('td').allInnerTexts()).map((x) => x.trim());
  expect(firstRow[heads.indexOf('Businessname')], 'Business Name value').not.toBe('');
  expect(firstRow[heads.indexOf('Email')], 'Email value').toMatch(/@/);
  expect(firstRow[heads.indexOf('Invoicenumber')], 'Invoice Number value').not.toBe('');
});
