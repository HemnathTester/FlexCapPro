import { test } from '../_support/wizard';

// Manual: TC_DRAFT_01. BLOCKED: Saving a draft means a real draft entity is created on the server (it cannot be deleted from UAT), and resuming needs a second login or a long wait. The wizard saves nothing locally, so this cannot be tested without creating data.
test("BE-WIZ-DRAFT-01-DRAFT-AND-RESUME-01-BLOCKED Complete three steps, log out and resume at the next incomplete step with the data intact", async () => {
  test.fixme(true, "Saving a draft means a real draft entity is created on the server (it cannot be deleted from UAT), and resuming needs a second login or a long wait. The wizard saves nothing locally, so this cannot be tested without creating data.");
});
