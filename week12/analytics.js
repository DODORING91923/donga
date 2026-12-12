import { appendFile } from "node:fs/promises";

export async function trackEvent(
  userId,
  eventName,
  variant = null,
  logFilePath = "experiment-logs.jsonl"
) {
  const event = {
    userId,
    eventName,
    variant,
    timestamp: new Date().toISOString(),
  };

  await appendFile(
    logFilePath,
    JSON.stringify(event) + "\n",
    "utf8"
  );

  return event;
}