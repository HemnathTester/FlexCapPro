import { test, expect, openEntity, expandCard } from './_support/entity';

// Manual: TC_ENT_CARD_07 (3 accounts: FAB BANK in AED, KWD and USD). Each account is its own block with Bank Name, Account Name, Account Number, IBAN and Currency
// (values are masked by design), exactly one is PRIMARY and none repeats.
test('SE-ENT-CARD-07-BANK-ACCOUNTS-COMPLETE Bank Account Information lists every linked account with its details, one PRIMARY account and no duplicates', async ({ page }) => {
  await openEntity(page);
  const text = await expandCard(page, 0);
  const bank = text.slice(text.indexOf('Bank Account Information'), text.indexOf('Uploaded Documents'));

  expect((bank.match(/FAB BANK/g) ?? []).length, 'accounts shown').toBe(3);
  for (const label of ['Account Name:', 'Account Number:', 'IBAN:', 'Currency:']) expect((bank.match(new RegExp(label, 'g')) ?? []).length, label).toBe(3);
  expect((bank.match(/PRIMARY/g) ?? []).length, 'primary accounts').toBe(1);

  const numbers = [...bank.matchAll(/Account Number:\s*(\S+)/g)].map((m) => m[1]);
  expect(new Set(numbers).size, `account numbers ${numbers.join(', ')}`).toBe(3);
  const ibans = [...bank.matchAll(/IBAN:\s*(\S+)/g)].map((m) => m[1]);
  expect(new Set(ibans).size, 'IBANs are distinct').toBe(3);
  for (const iban of ibans) expect(iban, 'IBAN is shown masked, not cut off').toMatch(/^[A-Z]{2}\d{2}\*+\d{4}$/);
  expect([...bank.matchAll(/Currency:\s*(\w+)/g)].map((m) => m[1]).sort()).toEqual(['AED', 'KWD', 'USD']);
});
