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

test("applies volume discount to medium non-enterprise accounts", () => {
  const account = { plan: Plans.PRO, isTrial: false, seatCount: 42 };

  assert.equal(shouldApplyVolumeDiscount(account), true);
  assert.equal(discountRateFor(account), 0.15);
});

test("applies standard segment discounts", () => {
  const education = { plan: Plans.PRO, isTrial: false, seatCount: 8, segment: "education" };
  const nonprofit = { plan: Plans.PRO, isTrial: false, seatCount: 8, segment: "nonprofit" };
  const startup = { plan: Plans.PRO, isTrial: false, seatCount: 8, segment: "startup" };

  assert.equal(discountRateFor(education), 0.15);
  assert.equal(discountRateFor(nonprofit), 0.15);
  assert.equal(discountRateFor(startup), 0.15);
});

test("applies beta launch discount to Japanese accounts", () => {
  const account = { plan: Plans.PRO, isTrial: false, seatCount: 8, segment: "beta", region: "JP" };

  assert.equal(shouldApplyVolumeDiscount(account), true);
  assert.equal(discountRateFor(account), 0.2);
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
