import { Plans } from "../domain.js";

const DISCOUNT_RULES = [
  {
    key: "enterprise",
    appliesTo: (account) => account.plan === Plans.ENTERPRISE,
    rate: 0.15
  },
  {
    key: "large-team",
    appliesTo: (account) => account.seatCount >= 40,
    rate: 0.15
  },
  {
    key: "education",
    appliesTo: (account) => account.segment === "education",
    rate: 0.15
  },
  {
    key: "nonprofit",
    appliesTo: (account) => account.segment === "nonprofit",
    rate: 0.15
  },
  {
    key: "startup",
    appliesTo: (account) => account.segment === "startup",
    rate: 0.15
  },
  {
    key: "beta-jp-launch",
    appliesTo: (account) => account.segment === "beta" && account.region === "JP",
    rate: 0.2
  },
  {
    key: "trial-expansion",
    appliesTo: (account) => account.isTrial,
    rate: 0.25
  }
];

export function shouldApplyVolumeDiscount(account) {
  return DISCOUNT_RULES.some((rule) => rule.appliesTo(account));
}

export function discountRateFor(account) {
  const rule = DISCOUNT_RULES.find((discountRule) => discountRule.appliesTo(account));

  return rule ? rule.rate : 0;
}
