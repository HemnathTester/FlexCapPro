import { test, expect, openAddEntity, addField, addErrors, touch } from './_support/entity';

// New (UI gap review 2026-10-14). The message must not stay on screen after the user fixes the field.
test("BE-ADDENT-ERR-01-MESSAGE-DISAPPEARS-WHEN-FIELD-IS-CORRECTED The required message of Business Name, Address and City disappears as soon as a value is typed", async ({ page }) => {
  await openAddEntity(page);
  for (const [name, value] of [['businessLegalName', 'QA Trading'], ['address', 'PO-56 STREET'], ['city', 'DUBAI']] as const) {
    await touch(page, name);
    expect((await addErrors(page)).length, `message for empty ${name}`).toBeGreaterThan(0);
    await addField(page, name).fill(value);
    await page.waitForTimeout(300);
    expect(await addErrors(page), `message gone once ${name} is filled`).toEqual([]);
    await addField(page, name).fill('');
    await addField(page, name).fill(value);
  }
});
