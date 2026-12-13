const fs = require("fs");
const path = require("path");

const dataPath = path.join(__dirname, "../data/ab-test-results.json");
const data = JSON.parse(fs.readFileSync(dataPath, "utf8"));

const metricNames = {
  location_visibility: "위치 확인",
  ease_of_use: "사용 편의성",
  satisfaction: "만족도",
};

function average(values) {
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function getGroupAverage(variant, metric) {
  const records = data.metrics.filter((item) => item.variant === variant);
  const values = records.flatMap((item) => item[metric]);
  return average(values);
}

console.log("=== GROUP RIDE A/B Test Analysis ===");
console.log(`참여자: ${data.participants}명`);
console.log(`설문 응답: ${data.total_responses}건`);
console.log("");

for (const [metric, label] of Object.entries(metricNames)) {
  console.log(`[${label}]`);

  for (const variant of ["A", "B"]) {
    const records = data.metrics.filter((item) => item.variant === variant);

    for (const record of records) {
      console.log(
        `${variant}안 ${record.week}주차: ${average(record[metric]).toFixed(2)}`
      );
    }

    console.log(
      `${variant}안 전체 평균: ${getGroupAverage(variant, metric).toFixed(2)}`
    );
  }

  const difference = getGroupAverage("A", metric) -
    getGroupAverage("B", metric);

  console.log(`A안과 B안 차이: ${difference.toFixed(2)}`);
  console.log("");
}

console.log("=== 주차별 변화 ===");

for (const variant of ["A", "B"]) {
  console.log(`\n${variant}안`);

  for (const metric of Object.keys(metricNames)) {
    const week1 = data.metrics.find(
      (item) => item.variant === variant && item.week === 1
    );
    const week2 = data.metrics.find(
      (item) => item.variant === variant && item.week === 2
    );

    const change = average(week2[metric]) - average(week1[metric]);

    console.log(`${metricNames[metric]}: ${change >= 0 ? "+" : ""}${change.toFixed(2)}`);
  }
}

console.log("\n※ 소규모 자기보고식 설문 결과이며 통계적 유의성이나 실제 도로 안전성을 입증하지 않습니다.");