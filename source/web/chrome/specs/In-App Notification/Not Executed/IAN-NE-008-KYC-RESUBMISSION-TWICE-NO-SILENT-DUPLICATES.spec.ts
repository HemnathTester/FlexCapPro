import { plainTest as test } from '../_support/notif';

// Manual: TC_IAN_008. NOT EXECUTED - Blocked: needs a Back Office / admin login, which is not in .env (only the Buyer and Supplier test accounts exist). Expected handling not specified by Dev (manual remark).
test("IAN-NE-008-KYC-RESUBMISSION-TWICE-NO-SILENT-DUPLICATES Requesting resubmission twice does not silently stack identical alerts", async () => {
  test.fixme(true, "Blocked: needs a Back Office / admin login, which is not in .env (only the Buyer and Supplier test accounts exist). Expected handling not specified by Dev (manual remark).");
});
