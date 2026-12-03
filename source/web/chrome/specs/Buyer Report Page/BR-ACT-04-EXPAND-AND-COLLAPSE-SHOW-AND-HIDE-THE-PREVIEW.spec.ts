import { test, expect, openSaved, card, expandIcon, openPreview } from './_support/report';

// Manual: TC_ACTION_04.
test("BR-ACT-04-EXPAND-AND-COLLAPSE-SHOW-AND-HIDE-THE-PREVIEW The chevron opens the report data inside the card and closes it again without breaking the layout", async ({ page, qa }) => {
  const [n] = await qa.make(1);
  await openSaved(page);
  const c = card(page, n);
  const widthBefore = (await c.boundingBox())!.width;
  expect(await c.locator('table').count(), 'closed at first').toBe(0);
  await openPreview(c);
  expect(Math.abs((await c.boundingBox())!.width - widthBefore), 'the card keeps its width (a scroll bar may take a few pixels)').toBeLessThan(20);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), 'no sideways scrolling of the page').toBeLessThanOrEqual(1);
  await expandIcon(c).click();
  await expect(c.locator('table')).toHaveCount(0);
  expect(Math.abs((await c.boundingBox())!.width - widthBefore), 'same width when closed again').toBeLessThan(20);
});
