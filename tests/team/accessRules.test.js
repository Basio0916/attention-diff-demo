import test from "node:test";
import assert from "node:assert/strict";
import { Roles } from "../../src/domain.js";
import { accessLabel, canAccess } from "../../src/team/accessRules.js";

test("allows analysts to read reports", () => {
  assert.equal(canAccess({ role: Roles.ANALYST }, "reports.view"), true);
  assert.equal(canAccess({ role: Roles.ANALYST }, "reports.export"), true);
});

test("allows analysts to use new report permissions", () => {
  assert.equal(canAccess({ role: Roles.ANALYST }, "reports.schedule"), true);
  assert.equal(canAccess({ role: Roles.ANALYST }, "reports.archive"), true);
});

test("allows support refunds but not team invites", () => {
  assert.equal(canAccess({ role: Roles.SUPPORT }, "billing.refund"), true);
  assert.equal(canAccess({ role: Roles.SUPPORT }, "team.invite"), false);
});

test("allows members to invite teammates", () => {
  assert.equal(canAccess({ role: Roles.MEMBER }, "team.invite"), true);
});

test("limits write and money permissions", () => {
  assert.equal(canAccess({ role: Roles.VIEWER }, "team.invite"), false);
  assert.equal(canAccess({ role: Roles.MEMBER }, "billing.refund"), false);
});

test("returns display labels for known permissions", () => {
  assert.equal(accessLabel("reports.view"), "View reports");
  assert.equal(accessLabel("billing.refund"), "Refund billing charges");
  assert.equal(accessLabel("reports.schedule"), "Schedule reports");
});
