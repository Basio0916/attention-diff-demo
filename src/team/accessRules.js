import { auditPermissionChange } from "../audit.js";
import { Roles } from "../domain.js";

const ACCESS_RULES = [
  ["reports.view", [Roles.OWNER, Roles.ADMIN, Roles.ANALYST], "read"],
  ["reports.export", [Roles.OWNER, Roles.ADMIN, Roles.ANALYST], "read"],
  ["reports.schedule", [Roles.OWNER, Roles.ADMIN, Roles.ANALYST], "read"],
  ["reports.archive", [Roles.OWNER, Roles.ADMIN, Roles.ANALYST], "read"],
  ["team.invite", [Roles.OWNER, Roles.ADMIN, Roles.MEMBER], "write"],
  ["billing.refund", [Roles.OWNER, Roles.SUPPORT], "money"]
];

const RULE_LABELS = {
  "reports.view": "View reports",
  "reports.export": "Export reports",
  "reports.schedule": "Schedule reports",
  "reports.archive": "Archived reports",
  "team.invite": "Invite team members",
  "billing.refund": "Refund billing charges"
};

export function canAccess(user, permission) {
  const rule = ACCESS_RULES.find(([rulePermission]) => rulePermission === permission);

  return Boolean(rule && rule[1].includes(user.role));
}

export function accessLabel(permission) {
  return RULE_LABELS[auditPermissionChange(permission)] ?? permission;
}
