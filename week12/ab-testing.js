import { createHash } from "node:crypto";

export function assignVariant(userId, salt = process.env.AB_TEST_SALT || "default") {
  if (process.env.AB_TEST_ENABLED !== "true") {
    return null;
  }

  const hash = createHash("sha256")
    .update(`${salt}:${userId}`)
    .digest("hex");

  const bucket = parseInt(hash.slice(0, 8), 16) % 100;

  return bucket < 50 ? "A" : "B";
}
