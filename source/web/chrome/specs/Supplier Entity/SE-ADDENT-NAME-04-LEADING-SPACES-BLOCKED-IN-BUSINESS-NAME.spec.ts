import { test, expect, openAddEntity, addField } from './_support/entity';

// New (live-UI review 2026-10-14). Business Name does not start with a space: spaces typed or pasted in front of the text are removed (the box has a "no space at the start" rule).
test('SE-ADDENT-NAME-04-LEADING-SPACES-BLOCKED-IN-BUSINESS-NAME Spaces typed or pasted at the start of Business Name are not kept', async ({ page }) => {
  await openAddEntity(page);
  const box = addField(page, 'businessLegalName');
  await box.pressSequentially('   LEAD');
  await expect(box, 'typed leading spaces are dropped').toHaveValue('LEAD');

  await box.fill('');
  await box.evaluate((el: HTMLInputElement) => { el.value = '   PASTED'; el.dispatchEvent(new Event('input', { bubbles: true })); });
  await expect(box, 'pasted leading spaces are dropped').toHaveValue('PASTED');

  await box.fill('');
  await box.pressSequentially('Inner space ok');
  await expect(box, 'spaces inside the text are kept').toHaveValue('Inner space ok');
});
