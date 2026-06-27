import test from "node:test";
import assert from "node:assert/strict";
import { Plans } from "../../src/domain.js";
import { discountRateFor, shouldApplyVolumeDiscount } from "../../src/pricing/discountPolicy.js";

test("applies volume discount to enterprise accounts", () => {
  const account = { plan: Plans.ENTERPRISE, isTrial: false, seatCount: 12 };

  assert.equal(shouldApplyVolumeDiscount(account), true);
  assert.equal(discountRateFor(account), 0.2);
});

test("applies volume discount to trial accounts", () => {
  const account = { plan: Plans.PRO, isTrial: true, seatCount: 3 };

  assert.equal(shouldApplyVolumeDiscount(account), true);
  assert.equal(discountRateFor(account), 0.2);
});

test("applies volume discount to large non-enterprise accounts", () => {
  const account = { plan: Plans.PRO, isTrial: false, seatCount: 42 };

  assert.equal(shouldApplyVolumeDiscount(account), true);
  assert.equal(discountRateFor(account), 0.2);
});

test("does not apply volume discount to small pro accounts", () => {
  const account = { plan: Plans.PRO, isTrial: false, seatCount: 8 };

  assert.equal(shouldApplyVolumeDiscount(account), false);
  assert.equal(discountRateFor(account), 0);
});
