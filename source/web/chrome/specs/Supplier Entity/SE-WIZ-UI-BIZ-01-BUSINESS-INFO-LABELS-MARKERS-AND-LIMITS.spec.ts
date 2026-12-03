import { test, expect, openWizardAt, expectNoWrites, fld } from './_support/wizard';

// New (UI gap review 2026-10-14). Ground truth of the screen captured 2026-10-14: every mandatory field is marked with * in its placeholder, the optional one is not, and each box has its length limit.
test("SE-WIZ-UI-BIZ-01-BUSINESS-INFO-LABELS-MARKERS-AND-LIMITS Business Info shows every field with its label, a * on each mandatory field (Address Line 2 has none) and the expected length limit", async ({ page }) => {
  const w = await openWizardAt(page, "biz");
  const fields: [string, string, string?][] = [["businessLegalName","Business Name *","100"],["commercialLicenseNumber","Commercial License Number *","30"],["businessTrn","Tax Registration Number (TRN) *","30"],["address1","Address Line 1 *","150"],["address2","Address Line 2","150"],["city","City *","100"],["zipCode","ZIP Code / Area Code *","10"],["country","Country *"],["mobileNumber","Mobile Number *","9"],["vatRegistrationNumber","VAT Registration Number *","50"],["websiteAddress","Website Address *","100"],["yearsInBusiness","Years in Business *","10"],["natureOfBusiness","Nature of Business *","100"],["annualProjectedVolume","Annual Projected Volume *","20"],["expectedMonthlyTransVolume","Expected Monthly Trans Volume *","20"],["averageTransVolume","Average Transaction Value *","20"],["maxDailyVolume","Maximum Daily Volume *","20"],["highestSingleTransactionValue","Highest Single Transaction Value *","20"],["numberOfOutlets","Number of Entities *","10"],["numberOfEmployees","Number of Employees *","10"]];
  for (const [fcn, placeholder, max] of fields) {
    await expect.soft(fld(page, fcn), `${fcn} placeholder`).toHaveAttribute('placeholder', placeholder);
    if (max) await expect.soft(fld(page, fcn), `${fcn} length limit`).toHaveAttribute('maxlength', max);
  }
  await expect.soft(page.locator('#businessLogoInput'), 'logo hint').toHaveAttribute('placeholder', 'Business Logo * (Max size: 1 MB. Allowed formats: JPG, JPEG, PNG)');
  await expect.soft(fld(page, 'establishmentType').locator('option').first(), 'Establishment Type label').toHaveText('Establishment Type *');
  expectNoWrites(w);
});
