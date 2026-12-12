import { appendFile } from "node:fs/promises";

export async function trackEvent(userId, eventName, variant = null) {
  const event = {
    userId,
    eventName,
    variant,
    timestamp: new Date().toISOString(),
  };

  await appendFile(
    "experiment-logs.jsonl",
    JSON.stringify(event) + "\n",
    "utf8"
  );

  return event;
}
