export const featureFlags = {
  newDashboard: {
    env: "FEATURE_NEW_DASHBOARD",
    allowedUsers: [],
  },
  betaReport: {
    env: "FEATURE_BETA_REPORT",
    allowedUsers: ["user-001", "user-002"],
  },
  darkMode: {
    env: "FEATURE_DARK_MODE",
    allowedUsers: [],
  },
};

export function isFeatureEnabled(flagName, userId, env = process.env) {
  const flag = featureFlags[flagName];

  if (!flag) {
    return false;
  }

  const enabled = env[flag.env] === "true";

  if (!enabled) {
    return false;
  }

  if (flag.allowedUsers.length > 0) {
    return flag.allowedUsers.includes(userId);
  }

  return true;
}
