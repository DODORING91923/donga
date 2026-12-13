const variants = {
  A: {
    name: "기본 위치 공유",
    features: {
      locationSharing: true,
      formationStatus: false
    }
  },
  B: {
    name: "위치 공유 + 대열 상태 표시",
    features: {
      locationSharing: true,
      formationStatus: true
    }
  }
};

function getVariant(userId) {
  const flag = process.env.GROUP_RIDE_EXPERIMENT || "B";

  if (flag === "A" || flag === "B") {
    return {
      variant: flag,
      ...variants[flag]
    };
  }

  throw new Error("GROUP_RIDE_EXPERIMENT은 A 또는 B여야 합니다.");
}

module.exports = { getVariant };