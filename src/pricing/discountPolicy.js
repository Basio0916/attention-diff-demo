import { Plans } from "../domain.js";
import { clampRate } from "../utils/rates.js";

export function shouldApplyVolumeDiscount(account) {
  if (account.plan === Plans.ENTERPRISE || account.isTrial) {
    return true;
  }

  return account.seatCount >= 40;
}

export function discountRateFor(account) {
  return shouldApplyVolumeDiscount(account) ? clampRate(0.2) : 0;
}
