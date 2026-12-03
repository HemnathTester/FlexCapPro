import { test } from '../_support/wizard';

// Manual: TC_ADMIN_EIDNUM_04. BLOCKED: Blocked: whether a repeated Emirates ID Number is refused is decided by the server when the draft is saved. A real save creates a real entity that cannot be deleted from UAT, so this is not tested. (The wizard saves nothing locally.)
test("SE-WIZ-ADMIN-EIDNUM-04-DUPLICATE-EMIRATES-ID-NUMBER-REJECTED A Emirates ID Number that is already used is rejected (needs a real save)", async () => {
  test.fixme(true, "Blocked: whether a repeated Emirates ID Number is refused is decided by the server when the draft is saved. A real save creates a real entity that cannot be deleted from UAT, so this is not tested. (The wizard saves nothing locally.)");
});
