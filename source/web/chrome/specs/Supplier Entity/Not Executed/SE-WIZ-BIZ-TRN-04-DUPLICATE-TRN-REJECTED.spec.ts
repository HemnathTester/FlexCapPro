import { test } from '../_support/wizard';

// Manual: TC_BIZ_TRN_04. BLOCKED: Blocked: whether a repeated TRN is refused is decided by the server when the draft is saved. A real save creates a real entity that cannot be deleted from UAT, so this is not tested. (The wizard saves nothing locally.)
test("SE-WIZ-BIZ-TRN-04-DUPLICATE-TRN-REJECTED A TRN that is already used is rejected (needs a real save)", async () => {
  test.fixme(true, "Blocked: whether a repeated TRN is refused is decided by the server when the draft is saved. A real save creates a real entity that cannot be deleted from UAT, so this is not tested. (The wizard saves nothing locally.)");
});
