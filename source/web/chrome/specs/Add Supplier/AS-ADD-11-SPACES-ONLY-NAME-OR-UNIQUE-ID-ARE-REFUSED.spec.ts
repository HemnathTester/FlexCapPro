import { test, expect, newSupplier, submitAdd, openAdd, fillAdd, dialogText, guardCreate } from './_support/supplier';
// Manual: extra (page-level gap review 2026-10-21).
test("AS-ADD-11-SPACES-ONLY-NAME-OR-UNIQUE-ID-ARE-REFUSED A Business Name or Unique ID made only of spaces is refused as empty and nothing is sent", async ({ page }) => {
  const seen = await guardCreate(page, 'abort');
  for (const [key, msg] of [['businessLegalName', 'Supplier Business Name is required.'], ['clientUid', 'Supplier Unique ID is required.']] as const) {
    await openAdd(page);
    await fillAdd(page, { ...newSupplier(), [key]: '     ' });
    await submitAdd(page).click();
    await page.waitForTimeout(1000);
    expect(await dialogText(page), key).toContain(msg);
  }
  expect(seen).toEqual([]);
});
