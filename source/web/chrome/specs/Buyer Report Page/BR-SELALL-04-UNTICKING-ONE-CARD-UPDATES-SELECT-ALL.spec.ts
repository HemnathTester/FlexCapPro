import { test, expect, openSaved, card, selectAllBox, cardCheck } from './_support/report';

// Manual: TC_SELECTALL_04. LIVE: Select All stays ticked although one card was unticked.
test("BR-SELALL-04-UNTICKING-ONE-CARD-UPDATES-SELECT-ALL After Select All, unticking one card makes the Select All box no longer fully ticked @known-defect", async ({ page, qa }) => {
  const [n] = await qa.make(1);
  await openSaved(page);
  await selectAllBox(page, 'saved').click();
  await expect(selectAllBox(page, 'saved')).toHaveAttribute('data-p-highlight', 'true');
  await cardCheck(card(page, n)).click();
  await expect(selectAllBox(page, 'saved'), 'Select All is no longer ticked').toHaveAttribute('data-p-highlight', 'false');
});
