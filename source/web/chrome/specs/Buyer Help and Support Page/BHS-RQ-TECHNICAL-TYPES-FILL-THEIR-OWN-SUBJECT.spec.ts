import { test, expect, openSupport, chooseCategory, chooseType, subjectBox, TECHNICAL_TYPES } from './_support/help';

// extra (page-level gap review 2026-10-21).
test("BHS-RQ-TECHNICAL-TYPES-FILL-THEIR-OWN-SUBJECT Choosing each Technical Query type fills the Subject with that type name", async ({ page }) => {
  await openSupport(page, 'Raise Query');
  await chooseCategory(page, 'Technical Query');
  for (const type of TECHNICAL_TYPES) {
    await chooseType(page, type);
    await expect(subjectBox(page), type).toHaveValue(type.slice(0, 50));
  }
});
