export default {
  testEnvironment: "node",
  transform: {},
  testMatch: ["**/*.test.js"],
  collectCoverageFrom: [
    "feature-flags.js",
    "ab-testing.js",
    "analytics.js"
  ],
  coverageDirectory: "coverage",
  coverageReporters: ["text", "lcov"],
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80
    }
  }
};