import { test, expect, openSaved, card, expandIcon, openPreview } from './_support/report';

// Manual: TC_ACTION_07. LIVE: opening a second card closes the first (only one preview is open at a time); the manual case expects them to be independent.
test("BR-ACT-07-SEVERAL-CARDS-CAN-BE-OPEN-AT-THE-SAME-TIME Two cards can be open together and closing one leaves the other open @known-defect", async ({ page, qa }) => {
  const [a, b] = await qa.make(2);
  await openSaved(page);
  await openPreview(card(page, a));
  await openPreview(card(page, b));
  await expect(card(page, a).locator('table'), 'the first card is still open').toBeVisible();
  await expandIcon(card(page, a)).click();
  await expect(card(page, a).locator('table')).toHaveCount(0);
  await expect(card(page, b).locator('table'), 'the other stays open').toBeVisible();
});
