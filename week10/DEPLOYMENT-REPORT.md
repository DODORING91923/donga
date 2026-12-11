# Week 10. 배포 자동화 실습

## 1. 프로젝트 소개

GitHub Actions, Docker, Netlify, Render를 활용하여
프런트엔드와 백엔드의 자동 배포 환경을 구축했습니다.

## 2. 프런트엔드 자동 배포

- 플랫폼: Netlify
- 배포 방식: GitHub 연동 자동 배포
- PR Preview: Netlify Deploy Preview

### 배포 주소
- Production: https://darling-brigadeiros-bc7465.netlify.app
- Deploy Preview: https://deploy-preview-86--darling-brigadeiros-bc7465.netlify.app

## 3. Docker 기반 배포

- 이미지 빌드: GitHub Actions
- 컨테이너: Docker
- 서버: Node.js
- Dockerfile: week10/server/Dockerfile

## 4. 클라우드 서버 배포

- 플랫폼: Render
- 배포 방식: Docker 기반 Web Service
- 상태: Live

### 헬스체크

- 경로: /health
- 응답 상태: healthy

## 5. 모니터링

- Render Logs를 통한 서버 실행 로그 확인
- Render Metrics를 통한 CPU 및 메모리 사용량 확인

## 6. 사용 기술

- GitHub Actions
- Docker
- Node.js
- Netlify
- Render