const fs = require("node:fs");
const path = require("node:path");

const filePath = path.join(
  __dirname,
  "../data/persona-feedback.json"
);

const data = JSON.parse(
  fs.readFileSync(filePath, "utf8")
);

const evaluations = data.evaluations;

const metrics = [
  { key: "usability", label: "사용 편의성" },
  { key: "usefulness", label: "기능 유용성" },
  { key: "clarity", label: "화면 이해도" }
];

console.log("=== GROUP RIDE 사용자 평가 결과 ===");
console.log(`평가 페르소나: ${evaluations.length}명`);

for (const metric of metrics) {
  const total = evaluations.reduce(
    (sum, item) => sum + item[metric.key],
    0
  );

  const average = total / evaluations.length;

  console.log(
    `${metric.label}: ${average.toFixed(2)} / 5`
  );
}

const improvements = evaluations.map((item) => ({
  persona: item.name,
  improvement: item.improvement
}));

console.log("\n=== 주요 개선 요구사항 ===");

for (const item of improvements) {
  console.log(`- ${item.persona}: ${item.improvement}`);
}