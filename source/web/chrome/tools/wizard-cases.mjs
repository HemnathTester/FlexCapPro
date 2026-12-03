// The case table for the onboarding-wizard part of the Supplier Entity module (manual tab "Supplier Entity", sections ONBOARDING - ...).
// One entry per manual case. `kind` picks the script template in generate-wizard.mjs; everything else is data.
// Live facts behind the choices are in implementation/plans/locator-maps/Supplier-Entity-Elements.md.

const PAYLOAD = '<script>alert(1)</script>';
export const cases = [];
const add = (c) => cases.push(c);

// ---------- field families ----------
// step: biz | as | admin (checked with Save and Proceed), sh (ADD STAKEHOLDER), bank (Add Account)
const text = (step, pre, label, fcn, max, extra = {}) => {
  const base = { step, fcn, label, max };
  add({ manual: `${pre}_01`, kind: 'valid', ...base, value: extra.valid ?? 'Rehan Airlines', ...extra });
  if (!extra.noEmpty) add({ manual: `${pre}_02`, kind: 'empty', ...base, ...extra });
  add({ manual: `${pre}_03`, kind: 'inject', ...base, ...extra });
  add({ manual: `${pre}_04`, kind: 'maxlen', ...base, ...extra });
};
const idLike = (step, pre, label, fcn, valid, bad, extra = {}) => {
  const base = { step, fcn, label };
  add({ manual: `${pre}_01`, kind: 'valid', ...base, value: valid, ...extra });
  add({ manual: `${pre}_02`, kind: 'empty', ...base, ...extra });
  add({ manual: `${pre}_03`, kind: 'format', ...base, bad, ...extra });
  add({ manual: `${pre}_04`, kind: 'dup', ...base, ...extra });
};
const upload = (step, pre, label, sel, ok, opts = {}) => {
  // ok: file factory for an allowed file; rejectName/ type for the unsupported / EICAR / oversize / corrupt files
  const base = { step, label, sel, ok, ...opts };
  if (!opts.noClean) add({ manual: `${pre}01`, kind: 'up-clean', ...base });
  if (!opts.noRequired) add({ manual: `${pre}02`, kind: 'up-required', ...base });
  add({ manual: `${pre}03`, kind: 'up-eicar', ...base });
  add({ manual: `${pre}04`, kind: 'up-unsupported', ...base });
  add({ manual: `${pre}05`, kind: 'up-big', ...base });
  add({ manual: `${pre}06`, kind: 'up-corrupt', ...base });
};

// ---------- Business Info ----------
text('biz', 'TC_BIZ_NAME', 'Business Name', 'businessLegalName', 100, { valid: 'Rehan Airlines', live: 'Live label is "Business Name" (the manual says "Organisation Name"); it is pre-filled from the Add New Entity pop-up.' });
idLike('biz', 'TC_BIZ_TRADE', 'Commercial License Number', 'commercialLicenseNumber', 'RE7437853878348', ['RE@#$123'], { live: 'Live label is "Commercial License Number" (the manual says "Trade/RE Reference Number").' });
idLike('biz', 'TC_BIZ_TRN', 'TRN', 'businessTrn', 'REH93949234', ['REH939'], { live: 'Live label is "Tax Registration Number (TRN)"; the message reads "TRN is required.".' });
text('biz', 'TC_BIZ_ADDR1', 'Address Line 1', 'address1', 150, { valid: 'PO-47 Street, Haba Mall, 5th floor' });
text('biz', 'TC_BIZ_ADDR2', 'Address Line 2', 'address2', 150, { valid: 'Near Al Barsha', noEmpty: true, live: 'Address Line 2 is optional (no "*"), so there is no empty case.' });
text('biz', 'TC_BIZ_CITY', 'City', 'city', 100, { valid: 'Dubai' });
idLike('biz', 'TC_BIZ_ZIP', 'ZIP Code', 'zipCode', '687376', ['AB!!'], { live: 'The field holds at most 10 characters.' });
add({ manual: 'TC_BIZ_COUNTRY_01', kind: 'country-valid', step: 'biz', label: 'Country' });
add({ manual: 'TC_BIZ_COUNTRY_02', kind: 'country-always', step: 'biz', label: 'Country' });
add({ manual: 'TC_BIZ_COUNTRY_03', kind: 'country-options', step: 'biz', label: 'Country' });
add({ manual: 'TC_BIZ_MOBILE_01', kind: 'valid', step: 'biz', fcn: 'mobileNumber', label: 'Mobile Number', value: '666464566', live: 'The number has nine digits; the country code is a separate list (+971 by default).' });
add({ manual: 'TC_BIZ_MOBILE_02', kind: 'empty', step: 'biz', fcn: 'mobileNumber', label: 'Mobile Number' });
add({ manual: 'TC_BIZ_MOBILE_03', kind: 'format', step: 'biz', fcn: 'mobileNumber', label: 'Mobile Number', bad: ['123', '37845abc4'] });
idLike('biz', 'TC_BIZ_VAT', 'VAT Registration Number', 'vatRegistrationNumber', 'RE9838948932948', ['VAT##123']);
add({ manual: 'TC_BIZ_WEB_01', kind: 'valid', step: 'biz', fcn: 'websiteAddress', label: 'Website Address', value: 'www.rehanairlines.com' });
add({ manual: 'TC_BIZ_WEB_02', kind: 'empty', step: 'biz', fcn: 'websiteAddress', label: 'Website Address' });
add({ manual: 'TC_BIZ_WEB_03', kind: 'format', step: 'biz', fcn: 'websiteAddress', label: 'Website Address', bad: ['wwrehanairlines'] });
add({ manual: 'TC_BIZ_ESTAB_01', kind: 'select-valid', step: 'biz', fcn: 'establishmentType', label: 'Establishment Type', value: 'LLC', live: 'The list has 11 types (Sole Proprietorship ... PrJSC); "Private Limited Company" from the manual is not one of them, so "LLC" is used.' });
add({ manual: 'TC_BIZ_ESTAB_02', kind: 'empty', step: 'biz', fcn: 'establishmentType', label: 'Establishment Type', select: true });
add({ manual: 'TC_BIZ_ESTAB_03', kind: 'options', step: 'biz', fcn: 'establishmentType', label: 'Establishment Type', expect: ['Sole Proprietorship', 'Sole Company LLC', 'Partnership Company', 'LLC', 'FZE', 'Freezone LLC', 'Freezone Company', 'Freezone LLE', 'PJSC', 'Civil Company', 'PrJSC'], live: 'The live order is not alphabetical (grouped by company type); only completeness, spelling and no duplicates are asserted.' });
add({ manual: 'TC_BIZ_YEARS_01', kind: 'valid', step: 'biz', fcn: 'yearsInBusiness', label: 'Years in Business', value: '8' });
add({ manual: 'TC_BIZ_YEARS_02', kind: 'empty', step: 'biz', fcn: 'yearsInBusiness', label: 'Years in Business' });
add({ manual: 'TC_BIZ_YEARS_03', kind: 'format', step: 'biz', fcn: 'yearsInBusiness', label: 'Years in Business', bad: ['-5', '0'], neg: true });
add({ manual: 'TC_BIZ_YEARS_04', kind: 'numeric', step: 'biz', fcn: 'yearsInBusiness', label: 'Years in Business' });
text('biz', 'TC_BIZ_NATURE', 'Nature of Business', 'natureOfBusiness', 100, { valid: 'Airline / Air Cargo Services' });
const AMOUNTS = [['ANNUAL', 'Annual Projected Volume', 'annualProjectedVolume', 0], ['MONTHVOL', 'Expected Monthly Trans Volume', 'expectedMonthlyTransVolume', 1], ['AVGVAL', 'Average Transaction Value', 'averageTransVolume', 2], ['MAXDAILY', 'Maximum Daily Volume', 'maxDailyVolume', 3], ['HIGHTXN', 'Highest Single Transaction Value', 'highestSingleTransactionValue', 4]];
for (const [k, label, fcn, idx] of AMOUNTS) {
  const b = { step: 'biz', fcn, label, idx };
  add({ manual: `TC_BIZ_${k}_01`, kind: 'valid', ...b, value: '50000', live: 'The currency is a list with only AED, preselected.' });
  add({ manual: `TC_BIZ_${k}_02`, kind: 'empty', ...b });
  add({ manual: `TC_BIZ_${k}_03`, kind: 'format', ...b, bad: ['-1000', '0'], neg: true });
  add({ manual: `TC_BIZ_${k}_04`, kind: 'currency-always', ...b });
  add({ manual: `TC_BIZ_${k}_05`, kind: 'cross', ...b });
}
upload('biz', 'TC_BIZ_LOGO_U', 'Business Logo', 'input[type=file]', 'png', { allowed: 'JPG, JPEG, PNG', unsupportedHint: /jpg|jpeg|png|format/i, errKey: /logo/i, live: 'Allowed formats: JPG, JPEG, PNG. The field is a click-to-choose box; the file name appears inside it.' });

// ---------- Commercial License / Articles of Association ----------
upload('clic', 'TC_CLIC_U', 'Commercial License Proof', 'input[type=file]', 'pdf', { allowed: 'PDF, DOC, DOCX, JPG, JPEG, PNG', unsupportedHint: /pdf|doc|jpg|jpeg|png|format/i, errKey: /license/i });
for (const [id, d] of [['EXP01', 'a document that expires in more than 21 days is accepted without a renewal warning'], ['EXP02', 'a document that expires within 21 days shows the renewal warning and cannot proceed'], ['EXP03', 'an already expired document is rejected and cannot proceed']])
  add({ manual: `TC_CLIC_${id}`, kind: 'blocked', step: 'clic', label: 'Commercial License expiry', why: 'The Commercial License step has no expiry date field and the page only says the file must be renewed if it expires in less than 21 days. Nothing on the screen reads an expiry date, so this needs real documents with an expiry date and the server to read them. Not testable from the screen alone.', topic: d });
upload('aoa', 'TC_AOA_U', 'Articles of Association Proof', 'input[type=file]', 'pdf', { allowed: 'PDF, DOC, DOCX, JPG, JPEG, PNG', unsupportedHint: /pdf|doc|jpg|jpeg|png|format/i, errKey: /articles/i });

// ---------- Stakeholder details (ADD STAKEHOLDER) ----------
text('sh', 'TC_SH_NAME', 'Stakeholder Name', 'name', 50, { valid: 'Sergey Kovalenko', live: 'The field holds at most 50 characters. Errors appear when ADD STAKEHOLDER is pressed.' });
add({ manual: 'TC_SH_DOB_01', kind: 'valid', step: 'sh', fcn: 'dateOfBirth', label: 'Date of Birth', value: '1985-03-15', live: 'A date picker (the field turns into a date input on focus); values are typed as yyyy-mm-dd. The picker already refuses dates after today (max attribute).' });
add({ manual: 'TC_SH_DOB_02', kind: 'empty', step: 'sh', fcn: 'dateOfBirth', label: 'Date of Birth' });
add({ manual: 'TC_SH_DOB_03', kind: 'dob-future', step: 'sh', fcn: 'dateOfBirth', label: 'Date of Birth' });
add({ manual: 'TC_SH_DOB_04', kind: 'dob-minor', step: 'sh', fcn: 'dateOfBirth', label: 'Date of Birth' });
add({ manual: 'TC_SH_NAT_01', kind: 'valid', step: 'sh', fcn: 'nationality', label: 'Nationality', value: 'United Arab Emirates', live: 'Nationality is a free-text field (letters only), not a dropdown.' });
add({ manual: 'TC_SH_NAT_02', kind: 'empty', step: 'sh', fcn: 'nationality', label: 'Nationality' });
add({ manual: 'TC_SH_NAT_03', kind: 'blocked', step: 'sh', label: 'Nationality options', why: 'Nationality is a free-text field in the live app, so there is no option list to check. Owner to confirm whether the manual case is outdated or a dropdown is missing.', topic: 'the Nationality dropdown lists every option, correctly spelled and in a logical order' });
add({ manual: 'TC_SH_RES_01', kind: 'valid', step: 'sh', fcn: 'residency', label: 'Residency', value: 'United Arab Emirates', live: 'Residency is a free-text field (letters only), not a dropdown.' });
add({ manual: 'TC_SH_RES_02', kind: 'empty', step: 'sh', fcn: 'residency', label: 'Residency' });
add({ manual: 'TC_SH_RES_03', kind: 'blocked', step: 'sh', label: 'Residency options', why: 'Residency is a free-text field in the live app, so there is no option list to check. Owner to confirm whether the manual case is outdated or a dropdown is missing.', topic: 'the Residency dropdown lists every option, correctly spelled and in a logical order' });
add({ manual: 'TC_SH_SHARE_01', kind: 'valid', step: 'sh', fcn: 'sharePercentage', label: 'Share Percentage', value: '45' });
add({ manual: 'TC_SH_SHARE_02', kind: 'empty', step: 'sh', fcn: 'sharePercentage', label: 'Share Percentage' });
add({ manual: 'TC_SH_SHARE_03', kind: 'format', step: 'sh', fcn: 'sharePercentage', label: 'Share Percentage', bad: ['-5', '0'], neg: true });
add({ manual: 'TC_SH_SHARE_04', kind: 'numeric', step: 'sh', fcn: 'sharePercentage', label: 'Share Percentage' });
add({ manual: 'TC_SH_IDTYPE_01', kind: 'select-valid', step: 'sh', fcn: 'idType', label: 'ID Type', value: 'Passport' });
add({ manual: 'TC_SH_IDTYPE_02', kind: 'empty', step: 'sh', fcn: 'idType', label: 'ID Type', select: true });
add({ manual: 'TC_SH_IDTYPE_03', kind: 'options', step: 'sh', fcn: 'idType', label: 'ID Type', expect: ['Passport', 'Emirates ID'] });
add({ manual: 'TC_SH_IDNUM_01', kind: 'valid', step: 'sh', fcn: 'idNumber', label: 'ID Number', value: 'A1234567' });
add({ manual: 'TC_SH_IDNUM_02', kind: 'empty', step: 'sh', fcn: 'idNumber', label: 'ID Number' });
add({ manual: 'TC_SH_IDNUM_03', kind: 'format', step: 'sh', fcn: 'idNumber', label: 'ID Number', bad: ['12@#$'], live: 'The field holds at most 15 characters and does not accept a leading space.' });
add({ manual: 'TC_SH_IDNUM_04', kind: 'dup', step: 'sh', fcn: 'idNumber', label: 'ID Number' });
upload('sh', 'TC_SH_IDCOPY_U', 'Stakeholder ID Copy', '#idCopyInput', 'pdf', { allowed: 'PDF, JPG, JPEG, PNG', unsupportedHint: /pdf|jpg|jpeg|png|format/i, errKey: /copy/i, live: 'Allowed formats on the live field: PDF, JPG, JPEG, PNG (the manual says PDF, JPG, JPEG).' });
add({ manual: 'TC_SH_ADD01', kind: 'sh-add-two' });
add({ manual: 'TC_SH_ADD02', kind: 'sh-edit-remove' });
add({ manual: 'TC_SH_SHARE_SUM01', kind: 'sh-sum-over' });
add({ manual: 'TC_SH_SHARE_SUM02', kind: 'sh-sum-exact' });
add({ manual: 'TC_SH_MIN01', kind: 'sh-min' });

// ---------- Authorized signatory (Save and Proceed) ----------
text('as', 'TC_AS_NAME', 'Authorized Signatory Name', 'name', 50, { valid: 'Rehan' });
text('as', 'TC_AS_DESIG', 'Designation', 'designation', 50, { valid: 'Head of Management' });
add({ manual: 'TC_AS_EMAIL_01', kind: 'valid', step: 'as', fcn: 'email', label: 'Email', value: 'rehan.airlines@rehanairlines.com' });
add({ manual: 'TC_AS_EMAIL_02', kind: 'empty', step: 'as', fcn: 'email', label: 'Email' });
add({ manual: 'TC_AS_EMAIL_03', kind: 'format', step: 'as', fcn: 'email', label: 'Email', bad: ['user@', 'user.com'] });
add({ manual: 'TC_AS_DOB_01', kind: 'valid', step: 'as', fcn: 'dateOfBirth', label: 'Date of Birth', value: '1980-01-10' });
add({ manual: 'TC_AS_DOB_02', kind: 'empty', step: 'as', fcn: 'dateOfBirth', label: 'Date of Birth' });
add({ manual: 'TC_AS_DOB_03', kind: 'dob-future', step: 'as', fcn: 'dateOfBirth', label: 'Date of Birth' });
add({ manual: 'TC_AS_DOB_04', kind: 'dob-minor', step: 'as', fcn: 'dateOfBirth', label: 'Date of Birth' });
add({ manual: 'TC_AS_NAT_01', kind: 'valid', step: 'as', fcn: 'nationality', label: 'Nationality', value: 'United Arab Emirates', live: 'Nationality is a free-text field, not a dropdown.' });
add({ manual: 'TC_AS_NAT_02', kind: 'empty', step: 'as', fcn: 'nationality', label: 'Nationality' });
add({ manual: 'TC_AS_NAT_03', kind: 'blocked', step: 'as', label: 'Nationality options', why: 'Nationality is a free-text field in the live app, so there is no option list to check. Owner to confirm whether the manual case is outdated or a dropdown is missing.', topic: 'the Nationality dropdown lists every option, correctly spelled and in a logical order' });
add({ manual: 'TC_AS_RES_01', kind: 'valid', step: 'as', fcn: 'residency', label: 'Residency', value: 'United Arab Emirates', live: 'Residency is a free-text field, not a dropdown.' });
add({ manual: 'TC_AS_RES_02', kind: 'empty', step: 'as', fcn: 'residency', label: 'Residency' });
add({ manual: 'TC_AS_RES_03', kind: 'blocked', step: 'as', label: 'Residency options', why: 'Residency is a free-text field in the live app, so there is no option list to check. Owner to confirm whether the manual case is outdated or a dropdown is missing.', topic: 'the Residency dropdown lists every option, correctly spelled and in a logical order' });
add({ manual: 'TC_AS_IDTYPE_01', kind: 'select-valid', step: 'as', fcn: 'idType', label: 'ID Type', value: 'Emirates ID' });
add({ manual: 'TC_AS_IDTYPE_02', kind: 'empty', step: 'as', fcn: 'idType', label: 'ID Type', select: true });
add({ manual: 'TC_AS_IDTYPE_03', kind: 'options', step: 'as', fcn: 'idType', label: 'ID Type', expect: ['Passport', 'Emirates ID'] });
add({ manual: 'TC_AS_IDNUM_01', kind: 'valid', step: 'as', fcn: 'idNumber', label: 'ID Number', value: '784198012345671' });
add({ manual: 'TC_AS_IDNUM_02', kind: 'empty', step: 'as', fcn: 'idNumber', label: 'ID Number' });
add({ manual: 'TC_AS_IDNUM_03', kind: 'format', step: 'as', fcn: 'idNumber', label: 'ID Number', bad: ['784-abc-###'] });
add({ manual: 'TC_AS_IDNUM_04', kind: 'dup', step: 'as', fcn: 'idNumber', label: 'ID Number' });
add({ manual: 'TC_AS_UPLOAD_CHK01', kind: 'as-no-upload' });

// ---------- Bank account details (Add Account) ----------
add({ manual: 'TC_BANK_IBAN_01', kind: 'valid', step: 'bank', fcn: 'bankIdentifierNumber', label: 'IBAN', value: 'AE278347873827842378347' });
add({ manual: 'TC_BANK_IBAN_02', kind: 'empty', step: 'bank', fcn: 'bankIdentifierNumber', label: 'IBAN' });
add({ manual: 'TC_BANK_IBAN_03', kind: 'format', step: 'bank', fcn: 'bankIdentifierNumber', label: 'IBAN', bad: ['AE12'] });
add({ manual: 'TC_BANK_IBAN_04', kind: 'dup', step: 'bank', fcn: 'bankIdentifierNumber', label: 'IBAN' });
add({ manual: 'TC_BANK_ACCNUM_01', kind: 'valid', step: 'bank', fcn: 'accountNumber', label: 'Account Number', value: '1234567890123', live: 'Digits only, at most 40.' });
add({ manual: 'TC_BANK_ACCNUM_02', kind: 'empty', step: 'bank', fcn: 'accountNumber', label: 'Account Number', live: 'The live message is "Account number is required." (lower-case n).' });
add({ manual: 'TC_BANK_ACCNUM_03', kind: 'format', step: 'bank', fcn: 'accountNumber', label: 'Account Number', bad: ['12ab@#'], live: 'The manual case has no test data ("None"); letters and symbols are used here.' });
add({ manual: 'TC_BANK_ACCNUM_04', kind: 'dup', step: 'bank', fcn: 'accountNumber', label: 'Account Number' });
text('bank', 'TC_BANK_ACCNAME', 'Account Name', 'accountName', 50, { valid: 'Rehan Airlines LLC' });
add({ manual: 'TC_BANK_NAME_01', kind: 'bank-valid', step: 'bank', fcn: 'bankName', label: 'Bank Name', live: 'Bank Name is a searchable list of 85 banks (ending in "Other (bank not listed)"), not a free-text field.' });
add({ manual: 'TC_BANK_NAME_02', kind: 'empty', step: 'bank', fcn: 'bankName', label: 'Bank Name', select: true });
add({ manual: 'TC_BANK_NAME_03', kind: 'bank-inject', step: 'bank', fcn: 'bankName', label: 'Bank Name' });
add({ manual: 'TC_BANK_NAME_04', kind: 'bank-long', step: 'bank', fcn: 'bankName', label: 'Bank Name' });
add({ manual: 'TC_BANK_ACCCUR_01', kind: 'select-valid', step: 'bank', fcn: 'accountCurrency', label: 'Account Currency', value: 'AED', live: 'The list contains only AED.' });
add({ manual: 'TC_BANK_ACCCUR_02', kind: 'empty', step: 'bank', fcn: 'accountCurrency', label: 'Account Currency', select: true });
add({ manual: 'TC_BANK_ACCCUR_03', kind: 'options', step: 'bank', fcn: 'accountCurrency', label: 'Account Currency', expect: ['AED'], exact: true });
add({ manual: 'TC_BANK_SETCUR_01', kind: 'select-valid', step: 'bank', fcn: 'settlementCurrency', label: 'Settlement Currency', value: 'AED', live: 'The list contains only AED.' });
add({ manual: 'TC_BANK_SETCUR_02', kind: 'empty', step: 'bank', fcn: 'settlementCurrency', label: 'Settlement Currency', select: true });
add({ manual: 'TC_BANK_SETCUR_03', kind: 'options', step: 'bank', fcn: 'settlementCurrency', label: 'Settlement Currency', expect: ['AED'], exact: true });
text('bank', 'TC_BANK_BRANCH', 'Bank Branch', 'bankBranch', 100, { valid: 'Sheikh Zayed Road Branch' });
add({ manual: 'TC_BANK_EMIRATE_01', kind: 'valid', step: 'bank', fcn: 'bankEmirate', label: 'Bank Emirate', value: 'Dubai', live: 'Bank Emirate is a free-text field (at most 50), not a dropdown.' });
add({ manual: 'TC_BANK_EMIRATE_02', kind: 'empty', step: 'bank', fcn: 'bankEmirate', label: 'Bank Emirate' });
add({ manual: 'TC_BANK_EMIRATE_03', kind: 'blocked', step: 'bank', label: 'Bank Emirate options', why: 'Bank Emirate is a free-text field in the live app, so there is no option list to check. Owner to confirm whether the manual case is outdated or a dropdown is missing.', topic: 'the Bank Emirate dropdown lists every emirate, correctly spelled and in a logical order' });
upload('bank', 'TC_BANK_LETTER_U', 'Bank Letter', 'input[type=file]', 'pdf', { allowed: 'PDF, DOC, DOCX', unsupportedHint: /pdf|doc|format/i, errKey: /letter/i });
add({ manual: 'TC_BANK_ADD01', kind: 'bank-add-two' });
add({ manual: 'TC_BANK_MIN01', kind: 'bank-min' });
add({ manual: 'TC_BANK_IBAN_CHECKSUM01', kind: 'format', step: 'bank', fcn: 'bankIdentifierNumber', label: 'IBAN checksum', bad: ['AE12INVALID000'], checksum: true });

// ---------- Account admin (Save and Proceed) ----------
add({ manual: 'TC_ADMIN_NAME_01', kind: 'valid', step: 'admin', fcn: 'adminName', label: 'Admin Name', value: 'Dinesh', live: 'Admin Name is a free-text field (letters only, at most 50), not a dropdown of existing admins.' });
add({ manual: 'TC_ADMIN_NAME_02', kind: 'empty', step: 'admin', fcn: 'adminName', label: 'Admin Name' });
add({ manual: 'TC_ADMIN_NAME_03', kind: 'blocked', step: 'admin', label: 'Admin Name options', why: 'Admin Name is a free-text field in the live app, so there is no option list to check. Owner to confirm whether the manual case is outdated or a dropdown is missing.', topic: 'the Admin Name dropdown lists every existing admin' });
add({ manual: 'TC_ADMIN_MOBILE_01', kind: 'valid', step: 'admin', fcn: 'adminContactNumber', label: 'Admin Mobile Number', value: '501234567', live: 'Nine digits; the country code is a separate list (+971 by default).' });
add({ manual: 'TC_ADMIN_MOBILE_02', kind: 'empty', step: 'admin', fcn: 'adminContactNumber', label: 'Admin Mobile Number' });
add({ manual: 'TC_ADMIN_MOBILE_03', kind: 'format', step: 'admin', fcn: 'adminContactNumber', label: 'Admin Mobile Number', bad: ['123', '37845abc4'] });
add({ manual: 'TC_ADMIN_EMAIL01', kind: 'blocked', step: 'admin', label: 'Admin Email pre-fill', why: 'The live Admin Email is an empty, editable field (Admin Name is free text, so nothing can pre-populate it). The manual case describes a different screen (an Admin dropdown that fills the e-mail). Owner to confirm whether the manual case is outdated.', topic: 'the Admin Email is pre-populated and read-only for an existing admin' });
add({ manual: 'TC_ADMIN_EIDNUM_01', kind: 'valid', step: 'admin', fcn: 'adminCivilId', label: 'Emirates ID Number', value: '784199012345671', live: 'A numeric field of at most 15 digits: the dashes in "784-1990-1234567-1" cannot be typed.' });
add({ manual: 'TC_ADMIN_EIDNUM_02', kind: 'empty', step: 'admin', fcn: 'adminCivilId', label: 'Emirates ID Number' });
add({ manual: 'TC_ADMIN_EIDNUM_03', kind: 'format', step: 'admin', fcn: 'adminCivilId', label: 'Emirates ID Number', bad: ['784'] , live: 'The live field is numeric (letters cannot be typed), so a too-short number is used for the invalid case.' });
add({ manual: 'TC_ADMIN_EIDNUM_04', kind: 'dup', step: 'admin', fcn: 'adminCivilId', label: 'Emirates ID Number' });
upload('admin', 'TC_ADMIN_EIDCOPY_U', 'Emirates ID Copy', '#file-adminDoc', 'pdf', { allowed: 'PDF, JPG, JPEG, PNG, DOC, DOCX', unsupportedHint: /pdf|jpg|jpeg|png|doc|format/i, errKey: /copy|emirates/i });
add({ manual: 'TC_ADMIN_SELECT01', kind: 'blocked', step: 'admin', label: 'Existing admin auto-fill', why: 'There is no dropdown of existing admins on the live Account Admin step (Admin Name is free text), so nothing can be selected to auto-fill. Owner to confirm whether the manual case is outdated.', topic: 'selecting an existing admin fills in their details' });

// ---------- Invoice templates ----------
upload('inv', 'TC_INV_PDF_TEMPLATE_U', 'Invoice PDF Template', '#invoiceTemplate', 'pdf', { allowed: 'PDF', unsupportedHint: /pdf|format/i, errKey: /template|pdf/i, noRequired: true, live: 'Allowed format: PDF only.' });
upload('inv', 'TC_INV_CSV_TEMPLATE_U', 'Invoice CSV Template', '#invoiceCsvTemplate', 'csv', { allowed: 'CSV', unsupportedHint: /csv|format/i, errKey: /template|csv/i, noRequired: true, live: 'Allowed format: CSV only.' });
add({ manual: 'TC_INVTEMP_INJ01', kind: 'blocked', step: 'inv', label: 'CSV formula injection', why: 'Whether a CSV formula or command payload is sanitised happens on the server when the file is stored. The screen cannot show it, and storing a file needs a real draft save (a real entity). Not testable without creating data.', topic: 'a CSV formula/command injection payload is sanitised or rejected with a warning' });

// ---------- Review & submit, T&C, compliance, stepper, draft ----------
add({ manual: 'TC_TNC_01', kind: 'tnc-accept' });
add({ manual: 'TC_TNC_02', kind: 'tnc-required' });
add({ manual: 'TC_TNC_03', kind: 'tnc-content' });
add({ manual: 'TC_TNC_04', kind: 'tnc-persist' });
add({ manual: 'TC_COMP_01', kind: 'comp-complete' });
add({ manual: 'TC_COMP_02', kind: 'comp-incomplete' });
add({ manual: 'TC_COMP_03', kind: 'comp-icon' });
add({ manual: 'TC_REVIEW_01', kind: 'review-data' });
add({ manual: 'TC_REVIEW_02', kind: 'review-edit-links' });
add({ manual: 'TC_REVIEW_03', kind: 'review-edit-updates' });
add({ manual: 'TC_REVIEW_04', kind: 'review-incomplete-blocked' });
add({ manual: 'TC_REVIEW_05', kind: 'blocked', step: 'review', label: 'Final submit', why: 'A successful final submit creates a real entity and sends it to back-office verification. Entities cannot be deleted from UAT, so the final submit is never pressed against the server. (The review page itself is covered by TC_REVIEW_01..04.)', topic: 'a complete onboarding submits successfully and shows a confirmation' });
add({ manual: 'TC_STEP_01', kind: 'step-percent' });
add({ manual: 'TC_STEP_02', kind: 'step-icons' });
add({ manual: 'TC_STEP_03', kind: 'step-save-blocked' });
add({ manual: 'TC_STEP_04', kind: 'step-previous' });
add({ manual: 'TC_STEP_05', kind: 'step-url' });
add({ manual: 'TC_STEP_06', kind: 'step-back-nav' });
for (const [n, t] of [['01', 'complete three steps, log out and resume at the next incomplete step with the data intact'], ['02', 'a partially filled step behaves consistently on resume'], ['03', 'uploaded files are still attached after resuming in a new session'], ['04', 'resuming does not duplicate stakeholders or bank accounts'], ['05', 'another user logging in never sees this user\'s draft'], ['06', 'the draft resumes at the right step after a long period of inactivity'], ['07', 'a browser refresh in the middle of a step keeps the steps already saved'], ['08', 'resuming lands on the next incomplete step wherever the user stopped']])
  add({ manual: `TC_DRAFT_${n}`, kind: 'blocked', step: 'draft', label: `Draft and resume ${n}`, why: 'Saving a draft means a real draft entity is created on the server (it cannot be deleted from UAT), and resuming needs a second login or a long wait. The wizard saves nothing locally, so this cannot be tested without creating data.', topic: t });
