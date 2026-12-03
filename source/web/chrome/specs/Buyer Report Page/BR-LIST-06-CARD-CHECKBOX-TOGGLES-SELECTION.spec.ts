import { test, expect, openSaved, card, cardCheck, isChecked } from './_support/report';

// Manual: TC_SAVEDLIST_06.
test("BR-LIST-06-CARD-CHECKBOX-TOGGLES-SELECTION Clicking the checkbox of a card selects it (green tick) and clicking again clears it", async ({ page, qa }) => {
  const [n] = await qa.make(1);
  await openSaved(page);
  const c = card(page, n);
  expect(await isChecked(c), 'starts unselected').toBe(false);
  await cardCheck(c).click();
  expect(await isChecked(c), 'selected').toBe(true);
  await cardCheck(c).click();
  expect(await isChecked(c), 'cleared').toBe(false);
});
