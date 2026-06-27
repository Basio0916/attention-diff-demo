import test from "node:test";
import assert from "node:assert/strict";
import { Plans } from "../../src/domain.js";
import { discountRateFor, shouldApplyVolumeDiscount } from "../../src/pricing/discountPolicy.js";

test("applies volume discount to enterprise accounts", () => {
  const account = { plan: Plans.ENTERPRISE, isTrial: false, seatCount: 12 };

  assert.equal(shouldApplyVolumeDiscount(account), true);
  assert.equal(discountRateFor(account), 0.15);
});

test("applies volume discount to large non-enterprise accounts", () => {
  const account = { plan: Plans.PRO, isTrial: false, seatCount: 60 };

  assert.equal(shouldApplyVolumeDiscount(account), true);
  assert.equal(discountRateFor(account), 0.15);
});

test("applies volume discount to education accounts", () => {
  const account = { plan: Plans.PRO, isTrial: false, seatCount: 8, segment: "education" };

  assert.equal(shouldApplyVolumeDiscount(account), true);
  assert.equal(discountRateFor(account), 0.15);
});

test("applies volume discount to nonprofit accounts", () => {
  const account = { plan: Plans.PRO, isTrial: false, seatCount: 8, segment: "nonprofit" };

  assert.equal(shouldApplyVolumeDiscount(account), true);
  assert.equal(discountRateFor(account), 0.15);
});

test("applies promotional discount to trial accounts", () => {
  const account = { plan: Plans.PRO, isTrial: true, seatCount: 8 };

  assert.equal(shouldApplyVolumeDiscount(account), true);
  assert.equal(discountRateFor(account), 0.25);
});

test("does not apply volume discount to small pro accounts", () => {
  const account = { plan: Plans.PRO, isTrial: false, seatCount: 8 };

  assert.equal(shouldApplyVolumeDiscount(account), false);
  assert.equal(discountRateFor(account), 0);
});
