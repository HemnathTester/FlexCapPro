import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, touch, valueOf } from './_support/wizard';

// New (UI gap review 2026-10-14). A real name is not altered silently. LIVE: same letters are dropped silently (see KI-BE-016).
test("BE-WIZ-ADMIN-NAME-05-NAME-WITH-ACCENT-APOSTROPHE-HYPHEN-KEPT Admin Name keeps legitimate characters (José Müller, O'Brien-Smith) as typed, or the box says why it cannot @known-defect", async ({ page }) => {
  const w = await openWizardAt(page, "admin");
  for (const typed of ["José Müller","O'Brien-Smith"]) {
    await setValue(page, "adminName", typed);
    await touch(page, "adminName");
    const shown = await valueOf(page, "adminName");
    expect(shown === typed || (await errorText(page, "adminName")) !== '', `"${typed}" must stay as typed or be refused with a message (the box now shows "${shown}")`).toBe(true);
  }
  expectNoWrites(w);
});
