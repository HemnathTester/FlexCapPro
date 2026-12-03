import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, touch, valueOf } from './_support/wizard';

// New (UI gap review 2026-10-14). KNOWN DEFECT (UAT):  (see KI-SE-016). A real name is not altered silently. LIVE: "José Müller" becomes "Jos Mller" and "O'Brien-Smith" becomes "OBrienSmith" with no message (see KI-SE-016).
test("SE-WIZ-SH-NAME-06-NAME-WITH-ACCENT-APOSTROPHE-HYPHEN-KEPT Stakeholder Name keeps legitimate characters (José Müller, O'Brien-Smith) as typed, or the box says why it cannot @known-defect", async ({ page }) => {
  const w = await openWizardAt(page, "sh");
  for (const typed of ["José Müller","O'Brien-Smith"]) {
    await setValue(page, "name", typed);
    await touch(page, "name");
    const shown = await valueOf(page, "name");
    expect(shown === typed || (await errorText(page, "name")) !== '', `"${typed}" must stay as typed or be refused with a message (the box now shows "${shown}")`).toBe(true);
  }
  expectNoWrites(w);
});
