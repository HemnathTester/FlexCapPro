import { test, expect, openAddEntity, fillAddEntity, addSubmit, addErrors, touch } from './_support/entity';

// New (UI gap review 2026-10-14). LIVE: both are accepted and Add Entity is enabled (see KI-SE-021).
test("SE-ADDENT-NAME-08-NUMBERS-OR-SYMBOLS-ONLY-NAME-REJECTED A Business Name made only of digits (12345) or only of symbols (!!!@@@###) cannot be submitted @known-defect", async ({ page }) => {
  await openAddEntity(page);
  await fillAddEntity(page, { address: 'PO-56 STREET, GYNE BUILDING', city: 'DUBAI', type: 'Supplier' });
  for (const bad of ['12345', '!!!@@@###']) {
    await fillAddEntity(page, { name: bad });
    await touch(page, 'businessLegalName');
    const refused = (await addSubmit(page).isDisabled()) || (await addErrors(page)).length > 0;
    expect(refused, `"${bad}" is not a business name`).toBe(true);
  }
});
