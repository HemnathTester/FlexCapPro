import { test, expect, openWizardAt, expectNoWrites, fld } from './_support/wizard';

// Covers the manual cases for fields the Buyer wizard does not have: VAT Registration Number, Website Address, Establishment Type, Years in Business,
// Nature of Business, Annual/Monthly/Average/Maximum/Highest volumes, Outlets and Employees (TC_FF_BIZ_VAT_*, WEB_*, ESTAB_*, YEARS_*, NATURE_*, ANNUAL_*, MONTHVOL_*, AVGVAL_*, MAXDAILY_*, HIGHTXN_*, OUTLETS_*, EMPLOYEES_*).
test('BE-WIZ-BIZ-ABSENT-01-SUPPLIER-ONLY-BUSINESS-FIELDS-NOT-ON-BUYER-STEP The Buyer Business Info step has none of the supplier-only fields, so their manual cases do not apply', async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  for (const f of ['vatRegistrationNumber', 'websiteAddress', 'establishmentType', 'yearsInBusiness', 'natureOfBusiness', 'annualProjectedVolume', 'expectedMonthlyTransVolume', 'averageTransVolume', 'maxDailyVolume', 'highestSingleTransactionValue', 'numberOfOutlets', 'numberOfEmployees']) {
    await expect(fld(page, f), `${f} is not on the Buyer step`).toHaveCount(0);
  }
  expectNoWrites(w);
});
