import { test, expect, openEntity, cardHeader, mutateBusinesses } from './_support/entity';

// New (UI gap review 2026-10-14). The list answer is changed locally (name only).
test("BE-ENT-MOCK-03-VERY-LONG-ENTITY-NAME-KEEPS-LAYOUT A business name of 200 characters without spaces does not push the Entity page sideways", async ({ page }) => {
  await mutateBusinesses(page, (rows) => rows.map((r, i) => (i === 0 ? { ...r, businessLegalName: 'A'.repeat(200), businessParentName: 'A'.repeat(200) } : r)));
  await openEntity(page);
  await page.waitForTimeout(800);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow, 'no sideways scrolling').toBeLessThanOrEqual(1);
  await expect(cardHeader(page, 0)).toBeVisible();
});
