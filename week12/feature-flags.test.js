import { isFeatureEnabled } from "./feature-flags.js";
import { assignVariant } from "./ab-testing.js";

describe("Feature Flags 테스트", () => {
  test("환경 변수가 true이면 기능이 활성화된다", () => {
    expect(
      isFeatureEnabled("newDashboard", "user-001", {
        FEATURE_NEW_DASHBOARD: "true"
      })
    ).toBe(true);
  });

  test("환경 변수가 false이면 기능이 비활성화된다", () => {
    expect(
      isFeatureEnabled("betaReport", "user-001", {
        FEATURE_BETA_REPORT: "false"
      })
    ).toBe(false);
  });

  test("허용된 사용자만 Beta Report를 사용할 수 있다", () => {
    const env = { FEATURE_BETA_REPORT: "true" };

    expect(isFeatureEnabled("betaReport", "user-001", env)).toBe(true);
    expect(isFeatureEnabled("betaReport", "user-003", env)).toBe(false);
  });

  test("존재하지 않는 Feature Flag는 비활성화된다", () => {
    expect(isFeatureEnabled("unknownFlag", "user-001", {})).toBe(false);
  });
});

describe("A/B Testing 테스트", () => {
  afterEach(() => {
    delete process.env.AB_TEST_ENABLED;
  });

  test("동일한 사용자는 항상 동일한 Variant를 받는다", () => {
    process.env.AB_TEST_ENABLED = "true";

    const first = assignVariant("user-001", "test-salt");
    const second = assignVariant("user-001", "test-salt");

    expect(first).toBe(second);
  });

  test("Variant는 A 또는 B로 배정된다", () => {
    process.env.AB_TEST_ENABLED = "true";

    expect(["A", "B"]).toContain(
      assignVariant("user-001", "test-salt")
    );
  });

  test("A/B 테스트가 비활성화되면 Variant를 배정하지 않는다", () => {
    process.env.AB_TEST_ENABLED = "false";

    expect(assignVariant("user-001")).toBeNull();
  });
});