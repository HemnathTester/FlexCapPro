import { test, expect, openSaved, card } from './_support/report';

// Manual: extra (live-UI review).
test("BR-ACT-11-ADJUST-PANEL-CHANGES-THE-PANEL-HEIGHT-AND-BACK The Adjust Panel icon makes a panel taller and a second click brings it back", async ({ page }) => {
  await openSaved(page);
  const panel = page.locator('.report-list-container').first().locator('xpath=ancestor::div[contains(@class,"card")][1]');
  const before = (await panel.boundingBox())!.height;
  await page.locator('i[title="Adjust Panel"]').first().click();
  await page.waitForTimeout(800);
  const wide = (await panel.boundingBox())!.height;
  expect(wide, 'taller after the first click').toBeGreaterThan(before);
  await page.locator('i[title="Adjust Panel"]').first().click();
  await page.waitForTimeout(800);
  expect((await panel.boundingBox())!.height, 'back to the first height').toBeCloseTo(before, -1);
});
