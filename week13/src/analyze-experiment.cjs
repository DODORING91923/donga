const fs = require("node:fs");
const path = require("node:path");

const filePath = path.join(
  __dirname,
  "../data/ab-test-results.json"
);

const data = JSON.parse(
  fs.readFileSync(filePath, "utf8")
);

const metrics = [
  "feature_usage_rate",
  "task_completion_rate",
  "satisfaction_score",
  "usability_score"
];

const labels = {
  feature_usage_rate: "기능 사용률",
  task_completion_rate: "작업 완료율",
  satisfaction_score: "만족도",
  usability_score: "사용 편의성"
};

console.log("=== GROUP RIDE A/B 테스트 분석 ===");

for (const metric of metrics) {
  const variantA = data.metrics.filter(
    (item) => item.variant === "A"
  );

  const variantB = data.metrics.filter(
    (item) => item.variant === "B"
  );

  const averageA =
    variantA.reduce((sum, item) => sum + item[metric], 0) /
    variantA.length;

  const averageB =
    variantB.reduce((sum, item) => sum + item[metric], 0) /
    variantB.length;

  console.log(`\n${labels[metric]}`);
  console.log(`A안: ${averageA.toFixed(2)}`);
  console.log(`B안: ${averageB.toFixed(2)}`);
  console.log(`차이: ${(averageB - averageA).toFixed(2)}`);
}