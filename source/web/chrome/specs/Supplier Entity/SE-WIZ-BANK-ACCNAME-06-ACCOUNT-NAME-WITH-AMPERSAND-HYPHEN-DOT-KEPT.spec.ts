import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, touch, valueOf } from './_support/wizard';

// New (UI gap review 2026-10-14). A real name is not altered silently. LIVE: the box keeps letters and spaces only, so "&", "-", "." and digits vanish silently (see KI-SE-016).
test("SE-WIZ-BANK-ACCNAME-06-ACCOUNT-NAME-WITH-AMPERSAND-HYPHEN-DOT-KEPT Account Name keeps legitimate characters (Smith & Sons Trading Co., A-B Logistics 2) as typed, or the box says why it cannot @known-defect", async ({ page }) => {
  const w = await openWizardAt(page, "bank");
  for (const typed of ["Smith & Sons Trading Co.","A-B Logistics 2"]) {
    await setValue(page, "accountName", typed);
    await touch(page, "accountName");
    const shown = await valueOf(page, "accountName");
    expect(shown === typed || (await errorText(page, "accountName")) !== '', `"${typed}" must stay as typed or be refused with a message (the box now shows "${shown}")`).toBe(true);
  }
  expectNoWrites(w);
});
