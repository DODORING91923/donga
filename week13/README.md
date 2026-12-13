# Week 13 - GROUP RIDE 실험 및 검증

## 1. 실험 개요

GROUP RIDE의 그룹 위치 공유 기능을 대상으로 A/B 테스트를 설계하고 사용자 시나리오를 평가한다.

- A안: 기본 위치 공유
- B안: 기본 위치 공유 + 대열 상태 표시

## 2. 사용자 평가

서로 다른 10개 LLM 페르소나를 구성하여 사용 시나리오를 평가했다.

평가 항목:
- 사용 편의성
- 기능 유용성
- 화면 이해도
- 개선 요구사항

평가 결과:
- 사용 편의성: 3.70 / 5
- 기능 유용성: 4.60 / 5
- 화면 이해도: 3.90 / 5

## 3. Feature Flag 및 A/B 테스트

환경변수 `GROUP_RIDE_EXPERIMENT`를 사용하여 A안과 B안을 전환한다.

A안 실행 명령어:

    $env:GROUP_RIDE_EXPERIMENT="A"
    node week13\src\test-feature-flag.cjs

B안 실행 명령어:

    $env:GROUP_RIDE_EXPERIMENT="B"
    node week13\src\test-feature-flag.cjs

## 4. 결과 분석

| 지표 | A안 | B안 |
|---|---:|---:|
| 기능 사용률 | 80% | 90% |
| 작업 완료율 | 80% | 90% |
| 만족도 | 3.80 | 4.35 |
| 사용 편의성 | 3.90 | 4.05 |

## 5. 의사결정

**Persevere - B안 유지**

시나리오 기반 비교 결과에서 B안이 모든 지표에서 높은 값을 기록했다.

후속 개선 사항:
- 첫 사용자 안내
- 그룹원 간 거리 표시
- 대열 상태별 시각적 구분
- 위치 갱신 상태 표시

## 6. 주요 파일

| 파일 | 설명 |
|---|---|
| `docs/experiment-plan.md` | 실험 계획 및 시나리오 |
| `docs/decision-record.md` | 최종 의사결정 기록 |
| `data/personas.md` | 사용자 페르소나 10명 |
| `data/persona-feedback.json` | 페르소나 평가 데이터 |
| `data/ab-test-results.json` | A/B 비교 데이터 |
| `src/feature-flag.cjs` | Feature Flag 구현 |
| `src/test-feature-flag.cjs` | A/B 전환 테스트 |
| `src/evaluate-feedback.cjs` | 사용자 평가 집계 |
| `src/analyze-experiment.cjs` | A/B 지표 분석 |

## 7. 데이터 범위

사용자 평가는 LLM 페르소나 기반이며, A/B 비교 데이터는 시나리오 기반 시뮬레이션이다.

실제 사용자 10명의 응답이나 실제 서비스에서 2주간 운영한 실측 결과는 아니다.