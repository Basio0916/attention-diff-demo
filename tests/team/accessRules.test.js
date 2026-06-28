import test from "node:test";
import assert from "node:assert/strict";
import { Roles } from "../../src/domain.js";
import { accessLabel, canAccess } from "../../src/team/accessRules.js";

test("allows analysts to read reports", () => {
  assert.equal(canAccess({ role: Roles.ANALYST }, "reports.view"), true);
  assert.equal(canAccess({ role: Roles.ANALYST }, "reports.export"), true);
});

test("limits write and money permissions", () => {
  assert.equal(canAccess({ role: Roles.MEMBER }, "team.invite"), false);
  assert.equal(canAccess({ role: Roles.SUPPORT }, "billing.refund"), false);
});

test("returns display labels for known permissions", () => {
  assert.equal(accessLabel("reports.view"), "View reports");
  assert.equal(accessLabel("billing.refund"), "Refund billing charges");
});
