import { test, expect, openSupport, gridRows } from './_support/help';

// Manual: TC_QSTATUS_01, TC_QSTATUS_04, TC_E2E_04. The grid is built from divs (.table-row / .table-cell), 8 cells per row.
test('SHS-QS-GRID-COLUMNS-AND-ROWS Query Status shows all eight documented columns and complete rows (status badge, empty remarks shown as a dash, download action)', async ({ page }) => {
  await openSupport(page, 'Query Status');
  await expect(page.getByText('Your Queries')).toBeVisible();
  const headerText = await page.locator('body').innerText();
  const order = ['Ticket No.', 'Query Type', 'Subject', 'Query Date', 'Status', 'Remarks', 'Expected Resolution Date', 'Action'];
  let from = 0;
  for (const column of order) {
    const at = headerText.indexOf(column, from);
    expect(at, `column "${column}" present, in order`).toBeGreaterThanOrEqual(0);
    from = at + column.length;
  }

  const rows = gridRows(page);
  expect(await rows.count(), 'this entity has raised tickets').toBeGreaterThan(0);
  for (let i = 0; i < await rows.count(); i++) {
    const row = rows.nth(i);
    await expect(row.locator('.table-cell'), `row ${i + 1} has 8 cells`).toHaveCount(8);
    await expect(row.locator('.status-badge')).toHaveText(/\S/);
    await expect(row.locator('.action-icon[title=Download]')).toBeVisible();
    const remarks = (await row.locator('.table-cell').nth(5).innerText()).trim();
    expect(remarks.length, 'Remarks shows text or a dash, never blank').toBeGreaterThan(0);
  }
});
