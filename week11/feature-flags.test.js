import test from "node:test";
import assert from "node:assert/strict";
import { isFeatureEnabled } from "./feature-flags.js";
import { assignVariant } from "./ab-testing.js";

test("환경 변수가 true이면 Feature Flag가 활성화된다", () => {
  const env = { FEATURE_NEW_DASHBOARD: "true" };
  assert.equal(isFeatureEnabled("newDashboard", "user-001", env), true);
});

test("환경 변수가 false이면 Feature Flag가 비활성화된다", () => {
  const env = { FEATURE_BETA_REPORT: "false" };
  assert.equal(isFeatureEnabled("betaReport", "user-001", env), false);
});

test("허용된 사용자만 Beta Report를 사용할 수 있다", () => {
  const env = { FEATURE_BETA_REPORT: "true" };
  assert.equal(isFeatureEnabled("betaReport", "user-001", env), true);
  assert.equal(isFeatureEnabled("betaReport", "user-003", env), false);
});

test("존재하지 않는 Feature Flag는 비활성화된다", () => {
  assert.equal(isFeatureEnabled("unknownFlag", "user-001", {}), false);
});

test("동일한 사용자는 항상 동일한 Variant를 받는다", () => {
  const original = process.env.AB_TEST_ENABLED;
  process.env.AB_TEST_ENABLED = "true";

  try {
    const first = assignVariant("user-001", "test-salt");
    const second = assignVariant("user-001", "test-salt");
    assert.equal(first, second);
  } finally {
    if (original === undefined) delete process.env.AB_TEST_ENABLED;
    else process.env.AB_TEST_ENABLED = original;
  }
});

test("Variant는 A 또는 B로 배정된다", () => {
  const original = process.env.AB_TEST_ENABLED;
  process.env.AB_TEST_ENABLED = "true";

  try {
    const variant = assignVariant("user-001", "test-salt");
    assert.ok(["A", "B"].includes(variant));
  } finally {
    if (original === undefined) delete process.env.AB_TEST_ENABLED;
    else process.env.AB_TEST_ENABLED = original;
  }
});

test("A/B 테스트가 비활성화되면 Variant를 배정하지 않는다", () => {
  const original = process.env.AB_TEST_ENABLED;
  process.env.AB_TEST_ENABLED = "false";

  try {
    assert.equal(assignVariant("user-001"), null);
  } finally {
    if (original === undefined) delete process.env.AB_TEST_ENABLED;
    else process.env.AB_TEST_ENABLED = original;
  }
});
