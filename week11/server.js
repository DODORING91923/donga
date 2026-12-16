import "dotenv/config";
import express from "express";
import { isFeatureEnabled } from "./feature-flags.js";
import { assignVariant } from "./ab-testing.js";
import { trackEvent } from "./analytics.js";

const app = express();
app.use(express.json());

app.get("/", async (req, res) => {
  const userId = req.query.userId || "user-001";
  const variant = assignVariant(userId);

  if (variant) {
    await trackEvent(userId, "experiment_exposure", variant);
  }

  res.json({
    message: "Week 11 Feature Flag & A/B Testing",
    userId,
    features: {
      newDashboard: isFeatureEnabled("newDashboard", userId),
      betaReport: isFeatureEnabled("betaReport", userId),
      darkMode: isFeatureEnabled("darkMode", userId),
    },
    experiment: {
      enabled: process.env.AB_TEST_ENABLED === "true",
      variant,
    },
  });
});

app.post("/event", async (req, res) => {
  const { userId, eventName } = req.body;

  if (!userId || !eventName) {
    return res.status(400).json({ error: "userId and eventName are required" });
  }

  const variant = assignVariant(userId);
  const event = await trackEvent(userId, eventName, variant);

  res.json({ success: true, event });
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

const PORT = process.env.PORT || 3011;

app.listen(PORT, () => {
  console.log(`Week 11 server running on port ${PORT}`);
});
