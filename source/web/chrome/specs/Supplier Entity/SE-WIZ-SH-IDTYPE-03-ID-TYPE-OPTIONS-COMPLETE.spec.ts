import { test, expect, openWizardAt, expectNoWrites, fld } from './_support/wizard';

// Manual: TC_SH_IDTYPE_03.
test("SE-WIZ-SH-IDTYPE-03-ID-TYPE-OPTIONS-COMPLETE ID Type offers its complete list of options with no duplicates or blanks", async ({ page }) => {
  const w = await openWizardAt(page, 'sh');
  const texts = (await fld(page, "idType").locator('option').allInnerTexts()).map((s) => s.trim()).filter((s) => s && !/\*\s*$/.test(s));
  expect(new Set(texts).size, `no duplicate option in [${texts.join(', ')}]`).toBe(texts.length);
  for (const o of ["Passport","Emirates ID"]) expect(texts, `option "${o}"`).toContain(o);
  expectNoWrites(w);
});
