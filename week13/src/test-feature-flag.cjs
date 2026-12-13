const { getVariant } = require("./feature-flag.cjs");

const user = getVariant("user-001");

console.log("=== GROUP RIDE Feature Flag ===");
console.log("실험 그룹:", user.variant);
console.log("실험 기능:", user.name);
console.log("기능 설정:", user.features);