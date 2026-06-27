import { Plans } from "../domain.js";

export function shouldApplyVolumeDiscount(account) {
  if (account.plan === Plans.ENTERPRISE) {
    return true;
  }

  return account.seatCount >= 50;
}

export function discountRateFor(account) {
  return shouldApplyVolumeDiscount(account) ? 0.15 : 0;
}

