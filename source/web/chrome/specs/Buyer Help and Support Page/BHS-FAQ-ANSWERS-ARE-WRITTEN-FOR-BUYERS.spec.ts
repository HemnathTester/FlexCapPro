import { test, expect, openHelp, faqQuestions } from './_support/help';

// extra (live-UI review 2026-10-21). VERIFIED 2026-10-21: the Buyer Help page shows the same FAQ as the Supplier page; the first answer starts
// "Suppliers have the convenience of submitting invoices through two methods ..." although a buyer does not submit invoices (OQ-BHS-1).
test('BHS-FAQ-ANSWERS-ARE-WRITTEN-FOR-BUYERS The FAQ answers on the buyer\'s Help page are not addressed to suppliers @known-defect', async ({ page }) => {
  await openHelp(page);
  const count = await faqQuestions(page).count();
  const answers: string[] = [];
  for (let i = 0; i < count; i++) {
    await faqQuestions(page).nth(i).click();
    await page.waitForTimeout(500);
    answers.push((await page.locator('.accordion-collapse.show').allInnerTexts()).join(' ').replace(/\s+/g, ' '));
  }
  const forSuppliers = answers.filter((a) => /\bsuppliers? (have|can|submit|enter)|enables suppliers/i.test(a));
  expect(forSuppliers.map((a) => a.slice(0, 60)), 'answers written for suppliers').toEqual([]);
});
