import { test, expect, openAddEntity, fillAddEntity, addField, addDialog } from './_support/entity';

// New (live-UI review 2026-10-14). Keyboard use: Tab moves Business Name, Address, City, Currency, Buyer, Supplier, then Add Entity (once it is enabled); Esc closes.
test('BE-ADDENT-KEY-01-TAB-ORDER-FOLLOWS-FIELD-ORDER The Tab key moves through the pop-up in field order, reaches Add Entity when it is enabled, and Esc closes it', async ({ page }) => {
  await openAddEntity(page);
  const where = () => page.evaluate(() => {
    const a = document.activeElement as HTMLElement | null;
    return a?.getAttribute('formcontrolname') || (a?.innerText ?? '').trim().slice(0, 20) || a?.tagName || '';
  });
  await addField(page, 'businessLegalName').focus();
  const order: string[] = [await where()];
  for (let i = 0; i < 5; i++) { await page.keyboard.press('Tab'); order.push(await where()); }
  expect(order).toEqual(['businessLegalName', 'address', 'city', 'AED', 'Buyer', 'Supplier']);

  await fillAddEntity(page, { name: 'QA OK', address: 'PO-56 STREET, GYNE BUILDING', city: 'DUBAI', type: 'Supplier' });
  await page.locator('button.pill-btn', { hasText: 'Supplier' }).focus();
  await page.keyboard.press('Tab');
  expect(await where(), 'Tab reaches the enabled Add Entity button').toBe('Add Entity');
  await page.keyboard.press('Escape');
  await expect(addDialog(page)).toHaveCount(0);
});
