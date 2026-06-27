import { Roles } from "../domain.js";

export function canManageBilling(user) {
  return user.role === Roles.OWNER || user.role === Roles.ADMIN || user.role === Roles.MEMBER;
}

export function canViewBilling(user) {
  return user.role !== Roles.VIEWER;
}
