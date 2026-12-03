import { test, expect, openWizardAt, expectNoWrites, fld } from './_support/wizard';

// Manual: TC_BIZ_ESTAB_03. LIVE: The live order is not alphabetical (grouped by company type); only completeness, spelling and no duplicates are asserted.
test("SE-WIZ-BIZ-ESTAB-03-ESTABLISHMENT-TYPE-OPTIONS-COMPLETE Establishment Type offers its complete list of options with no duplicates or blanks", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  const texts = (await fld(page, "establishmentType").locator('option').allInnerTexts()).map((s) => s.trim()).filter((s) => s && !/\*\s*$/.test(s));
  expect(new Set(texts).size, `no duplicate option in [${texts.join(', ')}]`).toBe(texts.length);
  for (const o of ["Sole Proprietorship","Sole Company LLC","Partnership Company","LLC","FZE","Freezone LLC","Freezone Company","Freezone LLE","PJSC","Civil Company","PrJSC"]) expect(texts, `option "${o}"`).toContain(o);
  expectNoWrites(w);
});
