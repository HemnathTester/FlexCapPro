import { test, expect, openAddEntity, fillAddEntity, addDialog, addSubmit } from './_support/entity';

// New (live-UI review 2026-10-14). At a phone width (390 x 844) the pop-up fits the screen, every field is reachable and Add Entity can be pressed.
test('BE-ADDENT-RESP-01-POPUP-FITS-MOBILE-SCREEN On a phone-sized screen the Add New Entity pop-up fits the screen and can be filled and submitted', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openAddEntity(page);
  const box = await addDialog(page).boundingBox();
  expect(box && box.x >= 0 && box.x + box.width <= 391 && box.y >= 0 && box.y + box.height <= 845, `pop-up inside the screen (${JSON.stringify(box)})`).toBe(true);
  await fillAddEntity(page, { name: 'QA OK', address: 'PO-56 STREET, GYNE BUILDING', city: 'DUBAI', type: 'Supplier' });
  await expect(addSubmit(page)).toBeEnabled();
  const submit = await addSubmit(page).boundingBox();
  expect(submit && submit.x + submit.width <= 391 && submit.y + submit.height <= 845, 'the Add Entity button is on the screen').toBe(true);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), 'no horizontal scroll').toBe(true);
});
