import { test, expect, openEntity, expandCard, sensitiveValues } from './_support/entity';

// New (live-UI review 2026-10-14). Every eye icon on the first card (licence, mobile, date of birth, ID number, and the bank account number, IBAN and
// account name of each account) reveals its own value and can be hidden again.
test('SE-ENT-EYE-02-EVERY-MASKED-VALUE-CAN-BE-REVEALED Every masked value on the first card can be revealed and masked again', async ({ page }) => {
  test.setTimeout(3 * 60 * 1000);
  await openEntity(page);
  await expandCard(page, 0);
  const values = sensitiveValues(page, 0);
  const count = await values.count();
  expect(count).toBeGreaterThanOrEqual(9);
  for (let i = 0; i < count; i++) {
    const v = values.nth(i);
    const masked = (await v.locator('span').first().innerText()).trim();
    await v.locator('i').click();
    await expect(v.locator('i'), `#${i + 1} (${masked}) shows Hide after the click`).toHaveAttribute('title', 'Hide', { timeout: 10000 });
    const shown = (await v.locator('span').first().innerText()).trim();
    expect(shown, `#${i + 1} (${masked}) is revealed in full`).not.toContain('*');
    await v.locator('i').click();
    await expect(v.locator('i')).toHaveAttribute('title', 'Show');
    expect((await v.locator('span').first().innerText()).trim(), `#${i + 1} is masked again`).toBe(masked);
  }
});
