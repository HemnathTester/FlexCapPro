import { test, expect, openSupport, gridRows } from './_support/help';

// Manual: TC_QSTATUS_07 asks whether "N/A" is a defect. KNOWN DEFECT (UAT): the Query Type column shows N/A on every ticket,
// including tickets raised with a type (the type is shown under Subject for older tickets). The column should show the chosen type.
test('BHS-QS-QUERY-TYPE-COLUMN-SHOWS-TYPE The Query Type column shows the type each ticket was raised with, not N/A @known-defect', async ({ page }) => {
  await openSupport(page, 'Query Status');
  const rows = gridRows(page);
  const count = await rows.count();
  expect(count).toBeGreaterThan(0);
  const na: string[] = [];
  for (let i = 0; i < count; i++) {
    const cells = await rows.nth(i).locator('.table-cell').allInnerTexts();
    if (cells[1].trim() === 'N/A') na.push(`ticket ${cells[0].trim()}`);
  }
  expect(na, `Query Type shows N/A for: ${na.join(', ')}`).toEqual([]);
});
