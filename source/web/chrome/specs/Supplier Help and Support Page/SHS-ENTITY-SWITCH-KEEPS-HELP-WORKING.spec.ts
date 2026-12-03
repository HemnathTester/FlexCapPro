import { test, expect, openHelp, topTab, subTab, gridRows, faqQuestions } from './_support/help';

// Role/entity edge (replaces manual TC_QSTATUS_02, which assumed tickets are per entity). Live finding: the ticket list is loaded
// for the signed-in user ("raised-by/me"), so the Dubai SUPPLIER and Dubai BPSP SUPPLIER entities show the same tickets.
// This scenario checks Help keeps working after switching entity and records the ticket numbers seen under both entities.
test('SHS-ENTITY-SWITCH-KEEPS-HELP-WORKING After switching to the other approved entity, Help, FAQ and Query Status still work', async ({ page }, testInfo) => {
  const ticketNumbers = async () => {
    await topTab(page, 'Support').click();
    await subTab(page, 'Query Status').click();
    await expect(page.getByText('Your Queries')).toBeVisible();
    const rows = gridRows(page);
    await expect(rows.first(), 'tickets load').toBeVisible({ timeout: 20000 });
    const out: string[] = [];
    for (let i = 0; i < await rows.count(); i++) out.push((await rows.nth(i).locator('.table-cell').first().innerText()).trim());
    return out;
  };

  await openHelp(page);
  const before = await ticketNumbers();

  await page.getByText('Change Entity').first().click();
  await expect(page.getByText('Entity Selection')).toBeVisible();
  await page.getByText('BPSP SUPPLIER').first().click();
  await page.getByRole('button', { name: 'Yes' }).click();
  await expect(page).toHaveURL(/dashboard/);

  await openHelp(page);
  await expect(faqQuestions(page)).toHaveCount(3);
  const after = await ticketNumbers();
  testInfo.annotations.push({ type: 'tickets-before-switch', description: before.join(',') });
  testInfo.annotations.push({ type: 'tickets-after-switch', description: after.join(',') });
  expect(after.length, 'Query Status lists tickets under the second entity too').toBeGreaterThan(0);
  expect(after, 'tickets are per signed-in user, so both entities list the same ones').toEqual(before);
});
