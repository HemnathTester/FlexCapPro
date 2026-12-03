import { test, expect, openWizardAt, expectNoWrites, reviewText } from './_support/wizard';

// Manual: TC_REVIEW_01.
test("SE-WIZ-REVIEW-01-REVIEW-SHOWS-ALL-DATA The Review & Submit page shows the data entered in every step", async ({ page }) => {
  const w = await openWizardAt(page, 'review');
  const text = await reviewText(page);
  const expected = ['QA AUTOMATION SUPPLIER 01', 'RE7437853878348', 'REH93949234', 'PO-56 STREET, GYNE BUILDING', 'Near Al Barsha', 'DUBAI', '687376', 'United Arab Emirates', '666464566', 'RE9838948932948', 'www.rehanairlines.com', 'LLC', 'Airline / Air Cargo Services', '50000', 'Sergey Kovalenko', '100%', 'Passport: A1234567', 'Rehan', 'Head of Management', 'rehan.airlines@rehanairlines.com', '784198012345671', 'Rehan Airlines LLC', '1234567890123', 'AE278347873827842378347', 'Sheikh Zayed Road Branch', 'Dinesh', 'admin@qaautomation.com', '784199012345671', 'PDF Invoice Template', 'CSV Invoice Template'];
  for (const t of expected) expect(text, `the review shows "${t}"`).toContain(t);
  for (const s of ['Business Information', 'Commercial License', 'Articles of Association', 'Stakeholder Details', 'Bank Account Details', 'Authorized Signatory', 'Account Admin', 'Invoice Templates', 'Compliance Declarations']) expect(text, `section "${s}"`).toContain(s);
  expectNoWrites(w);
});
