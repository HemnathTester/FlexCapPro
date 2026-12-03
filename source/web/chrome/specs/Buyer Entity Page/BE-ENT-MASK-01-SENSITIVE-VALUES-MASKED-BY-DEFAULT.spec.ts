import { test, expect, openEntity, expandCard, sensitiveValues } from './_support/entity';

// LIVE (Buyer): four masked values (licence number, mobile, date of birth, ID number); there are no bank details.
// New (live-UI review 2026-10-14). The licence number, mobile, date of birth, ID number, bank account number, IBAN and account name are shown masked
// (****9384) and each has an eye icon to reveal it. No full value may be in the page before the user asks for it.
test('BE-ENT-MASK-01-SENSITIVE-VALUES-MASKED-BY-DEFAULT Licence number, mobile, date of birth, ID number and bank details are masked when the page loads, each with an eye icon', async ({ page }) => {
  await openEntity(page);
  const text = await expandCard(page, 0);
  const values = sensitiveValues(page, 0);
  const count = await values.count();
  expect(count, 'masked values on the first card').toBeGreaterThanOrEqual(4);
  for (let i = 0; i < count; i++) {
    const shown = (await values.nth(i).locator('span').first().innerText()).trim();
    expect(shown, `masked value #${i + 1} ("${shown}") hides part of the value`).toMatch(/\*/);
    await expect(values.nth(i).locator('i.bi-eye'), `masked value #${i + 1} has a Show icon`).toHaveAttribute('title', 'Show');
  }
  expect(await page.locator('i.bi-eye-slash').count(), 'nothing is revealed on load').toBe(0);
  expect(text, 'the full licence number is not in the page').not.toContain('PRO9043899384');
});
