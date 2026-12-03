import { test } from '../_support/entity';

// Manual: TC_ENT_MULTI_01. Blocked: the Buyer account has one entity only, so the behaviour between several cards cannot be checked on the live page. (The list is not changed locally for this check.)
test("BE-ENT-MULTI-01-CARDS-ARE-INDEPENDENT Each of the three registered entities is a separate card with its own data and no data bleeding between cards", async () => {
  test.fixme(true, "Blocked: the Buyer account has one entity only, so the behaviour between several cards cannot be checked on the live page. (The list is not changed locally for this check.)");
});
