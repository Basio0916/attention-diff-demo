import { Plans } from "../domain.js";

const DISCOUNT_RULES = [
  {
    key: "enterprise",
    appliesTo: (account) => account.plan === Plans.ENTERPRISE,
    rate: 0.15
  },
  {
    key: "large-team",
    appliesTo: (account) => account.seatCount >= 50,
    rate: 0.15
  }
];

export function shouldApplyVolumeDiscount(account) {
  return DISCOUNT_RULES.some((rule) => rule.appliesTo(account));
}

export function discountRateFor(account) {
  const rule = DISCOUNT_RULES.find((discountRule) => discountRule.appliesTo(account));

  return rule ? rule.rate : 0;
}
