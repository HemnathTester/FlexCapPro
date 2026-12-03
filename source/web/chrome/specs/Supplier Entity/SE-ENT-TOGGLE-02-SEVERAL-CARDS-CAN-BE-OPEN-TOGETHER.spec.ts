import { test, expect, openEntity, cardHeader, cardBody, cards } from './_support/entity';

// New (live-UI review 2026-10-14). Cards open and close independently: opening one never closes another.
test('SE-ENT-TOGGLE-02-SEVERAL-CARDS-CAN-BE-OPEN-TOGETHER Opening a second or third card does not close the first, and closing one leaves the others as they are', async ({ page }) => {
  await openEntity(page);
  const total = await cards(page).count();
  expect(total).toBeGreaterThanOrEqual(2);
  for (let i = 1; i < total; i++) await cardHeader(page, i).click();
  for (let i = 0; i < total; i++) await expect(cardBody(page, i), `card ${i + 1} is open`).toBeVisible();

  await cardHeader(page, 1).click();
  await expect(cardBody(page, 1)).toHaveCount(0);
  await expect(cardBody(page, 0), 'first card unaffected').toBeVisible();
  if (total > 2) await expect(cardBody(page, 2), 'third card unaffected').toBeVisible();
});
