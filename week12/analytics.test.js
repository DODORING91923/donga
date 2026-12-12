import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { trackEvent } from "./analytics.js";

describe("Analytics 테스트", () => {
  let tempDir;
  let logFile;

  beforeEach(async () => {
    tempDir = await mkdtemp(join(tmpdir(), "week12-"));
    logFile = join(tempDir, "experiment-logs.jsonl");
  });

  afterEach(async () => {
    await rm(tempDir, { recursive: true, force: true });
  });

  test("이벤트를 JSONL 로그 파일에 기록한다", async () => {
    const event = await trackEvent(
      "user-001",
      "button_click",
      "A",
      logFile
    );

    const content = await readFile(logFile, "utf8");
    const saved = JSON.parse(content.trim());

    expect(saved.userId).toBe("user-001");
    expect(saved.eventName).toBe("button_click");
    expect(saved.variant).toBe("A");
    expect(event.timestamp).toBe(saved.timestamp);
  });

  test("Variant가 명시적으로 null이면 null로 기록한다", async () => {
    const event = await trackEvent(
      "user-002",
      "conversion",
      null,
      logFile
    );

    expect(event.variant).toBeNull();
  });

  test("Variant 인수를 생략하면 기본값 null을 사용한다", async () => {
    const event = await trackEvent(
      "user-003",
      "page_view",
      undefined,
      logFile
    );

    expect(event.variant).toBeNull();
  });
});