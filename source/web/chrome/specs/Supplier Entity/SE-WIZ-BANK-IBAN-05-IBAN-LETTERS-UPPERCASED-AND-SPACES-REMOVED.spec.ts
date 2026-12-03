import { test, expect, openWizardAt, expectNoWrites, setValue, valueOf } from './_support/wizard';

// New (UI gap review 2026-10-14). KNOWN DEFECT (UAT): the 25-character limit counts the spaces before they are removed, so a spaced IBAN is cut (AE27 8347 ... 347 ends as AE278347873827842378) (see KI-SE-023). Pasting "ae27 8347 ..." from a bank letter must give a clean IBAN.
test("SE-WIZ-BANK-IBAN-05-IBAN-LETTERS-UPPERCASED-AND-SPACES-REMOVED An IBAN typed in lower case with spaces is stored in capitals without the spaces @known-defect", async ({ page }) => {
  const w = await openWizardAt(page, 'bank');
  await setValue(page, 'bankIdentifierNumber', 'ae27 8347 8738 2784 2378 347');
  expect(await valueOf(page, 'bankIdentifierNumber')).toBe('AE278347873827842378347');
  expectNoWrites(w);
});
