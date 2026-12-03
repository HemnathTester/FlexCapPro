import { test } from '../_support/wizard';

// Manual: TC_SH_IDNUM_04. BLOCKED: Blocked: whether a repeated ID Number is refused is decided by the server when the draft is saved. A real save creates a real entity that cannot be deleted from UAT, so this is not tested. (The wizard saves nothing locally.)
test("BE-WIZ-SH-IDNUM-04-DUPLICATE-ID-NUMBER-REJECTED A ID Number that is already used is rejected (needs a real save)", async () => {
  test.fixme(true, "Blocked: whether a repeated ID Number is refused is decided by the server when the draft is saved. A real save creates a real entity that cannot be deleted from UAT, so this is not tested. (The wizard saves nothing locally.)");
});
