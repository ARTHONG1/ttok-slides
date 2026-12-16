# 똑딱슬라이드 · Ttok Slides

**피클이나 뮤즈에게 발표 주제를 한 줄로 맡기세요.** 에이전트가 청중과 목적에 맞춰 내용을 구성하고, 브라우저에서 바로 발표할 수 있는 HTML을 코드로 만듭니다. 회의 제안, 제품 소개, 연구 발표, 여행기, 포트폴리오, 수업 등 어떤 주제든 시작할 수 있어요.

[**내 주제로 요청문 만들기 ↗**](https://arthong1.github.io/ttok-slides/)　·　[시작 파일](https://github.com/ARTHONG1/ttok-slides/releases/latest/download/start.md)　·　[스킬 ZIP](https://github.com/ARTHONG1/ttok-slides/releases/latest/download/ttok-slides.zip)　·　[English](README.en.md)　·　[MIT](LICENSE)

| [금요일 회의, 30분으로 줄여볼까요?](https://arthong1.github.io/ttok-slides/meeting.html) | [도시를 소리로 기억하는 법](https://arthong1.github.io/ttok-slides/city.html) |
|---|---|
| [![금요일 회의 안건과 달력](docs/meeting.jpg)](https://arthong1.github.io/ttok-slides/meeting.html#4) | [![도시의 밤과 소리](docs/city.jpg)](https://arthong1.github.io/ttok-slides/city.html#3) |
| **5분 제안 · 6장**　준비 시간이 길어져도 회의를 줄인 효과가 있을까요? [계산해 보기](https://arthong1.github.io/ttok-slides/meeting.html#4) | **4분 이야기 · 5장**　눈을 감으면 어떤 장소가 떠오르나요? [코드로 만든 소리 듣기](https://arthong1.github.io/ttok-slides/city.html#3) |
| [원고](skills/ttok-slides/assets/examples/meeting.json) · [HTML 내려받기](https://github.com/ARTHONG1/ttok-slides/releases/latest/download/meeting.html) | [원고](skills/ttok-slides/assets/examples/city.json) · [HTML 내려받기](https://github.com/ARTHONG1/ttok-slides/releases/latest/download/city.html) |

## 처음 쓰는 분께

1. [시작 페이지](https://arthong1.github.io/ttok-slides/)에서 **피클**, **뮤즈** 또는 **다른 AI**를 선택하세요.
2. 발표 주제를 적으세요. 직접 고르고 싶다면 **디자인 시안 3개**에 체크하세요. 공개가 필요할 때만 **24시간 링크와 QR**을 켜세요.
3. 요청문을 복사해 대화창에 붙여 넣으세요. 원고, 사진, 표가 있으면 그 대화에 함께 첨부하세요.

아래 문장에서 마지막 두 줄만 바꿔 바로 보내도 됩니다.

```text
똑딱슬라이드 스킬을 설치해 줘. 이미 있으면 바로 사용하고,
설치 기능이 없으면 이 가이드를 읽고 이번 대화에 적용해 줘.
https://arthong1.github.io/ttok-slides/start.md
https://github.com/ARTHONG1/ttok-slides

디자인과 구성은 맡길게. 발표 노트가 있는 HTML과 노트가 빠진 공유용 HTML을 파일로 줘.
이번 독서 모임에서 ‘왜 종이책에 메모하는가’를 주제로 5분 발표할 거야.
같은 문장에 밑줄만 친 경우와 질문을 적은 경우를 나란히 보여 줘.
```

링크를 열 수 없는 대화에서는 [시작 파일](https://github.com/ARTHONG1/ttok-slides/releases/latest/download/start.md)을 첨부하고 “이 파일의 방식으로 발표자료를 만들어 줘”라고 요청하세요. 앱에 따라 스킬 등록, 코드 실행, 첨부와 외부 업로드 권한이 다릅니다. 한 대화에만 적용했다면 새 대화에서 다시 불러 주세요.

## 이렇게도 맡겨 보세요

| 상황 | 대화창에 보낼 말 |
|---|---|
| 자료를 바탕으로 보고하기 | “첨부한 월간 보고서를 임원 회의용 7분 발표로 만들어 줘. 지난달과 달라진 지표와 오늘 결정할 일부터 보여 줘. 근거 없는 수치는 빼 줘.” |
| 제품 소개 | “동네 책방에 정기 배송 서비스를 소개할 거야. 고객이 책을 고르고 받는 과정을 6장으로 보여 줘. 한 장에서 직접 장르를 고르게 해 줘.” |
| 여행 이야기 | “첨부한 사진 다섯 장으로 부산 야간 산책기를 만들어 줘. 친구들 앞에서 3분 동안 말할 거야. 첫 장에서 걸었던 길을 선으로 그려 줘.” |
| 발표 방향 고르기 | “첫 장에 실제 내용을 넣어서 차분한 인쇄물, 밝은 도해, 어두운 무대 분위기의 시안 세 가지를 보여 줘. 고른 뒤 진행해.” |
| 수정하기 | “3쪽 비교표에 준비 시간도 넣어 줘. 관련 계산은 다시 확인하고 나머지 디자인은 유지해 줘. 수정용 원고도 같이 줘.” |
| 수업 준비 | “초등 6학년에게 달의 모양이 달라지는 이유를 설명할 거야. 달을 움직이는 모형과 확인 문제 두 개를 넣어 줘.” |

## 발표 당일

**발표자용** `presenter.html`에는 말할 내용이 담깁니다. **공유용** `audience.html`은 발표 노트 데이터를 뺀 파일입니다. 내려받은 HTML은 각각 한 파일로 인터넷 없이 열립니다. 편집용 PowerPoint 파일이 필요하면 별도 변환이 필요합니다.

← → 또는 스와이프로 이동 · **F** 전체화면 · **N** 노트 · **O** 목차와 테마 · **Home**과 **End** 첫 장과 끝 장

공개하고 싶을 때는 다음과 같이 부탁하세요.

> 공유용 자료만 24시간 공개해 줘. 실제로 열리는 링크와 QR 이미지, 만료 시각, QR 버튼이 있는 발표자용 HTML과 공유용 HTML을 줘.

업로드가 가능한 환경에서는 [here.now](https://here.now/docs)에 별도 호스팅 로그인 없이 공유용 파일 하나를 올립니다. **주소를 아는 누구나 접근할 수 있고 링크와 QR은 공개 후 최대 24시간 유효합니다.** 내려받은 파일은 만료되지 않아요. 본문과 이미지, 코드에 담긴 정보까지 공개되므로 기밀과 개인정보를 제외하세요. 파일 생성만 가능한 환경에서는 HTML을 받으세요.

## 더 많은 발표 예시

- [AI 에이전트와 바이브코딩](https://arthong1.github.io/ai-agent-vibecoding/)은 제작자가 직접 만든 40장짜리 원작으로, 이 스킬을 만들게 된 계기입니다. [고래 시연](https://arthong1.github.io/ai-agent-vibecoding/#30)과 [전송 항목 퀴즈](https://arthong1.github.io/ai-agent-vibecoding/#38)를 열어 보세요.
- [달은 왜 매일 다른 모양으로 보일까요?](https://arthong1.github.io/ttok-slides/moon.html)　스킬로 만든 9장짜리 과학 수업입니다. [5쪽 모형](https://arthong1.github.io/ttok-slides/moon.html#5)은 [NASA의 달 설명](https://science.nasa.gov/moon/top-moon-questions/)을 참고해 거리와 밝기를 단순화했습니다.
- [분모가 다른 분수 비교](https://arthong1.github.io/ttok-slides/fractions.html)　6장짜리 수학 수업입니다. [3쪽 막대](https://arthong1.github.io/ttok-slides/fractions.html#3)의 칸을 바꿔 보세요.

## 다른 에이전트와 개발자

[Agent Skills](https://agentskills.io/) 호환 도구에서 [스킬 폴더](skills/ttok-slides)를 등록하거나 다음 명령으로 설치하세요.

```sh
npx skills add ARTHONG1/ttok-slides --skill ttok-slides
```

브라우저 조작과 파일 다운로드가 가능한 에이전트는 [HTML 변환기](https://arthong1.github.io/ttok-slides/make.html)에서 원고를 직접 변환할 수 있습니다. 변환 과정은 브라우저 안에서 실행됩니다. 이 경로에서는 파일만 생성합니다.

저장소에서 직접 실행하려면 Node.js 20 이상을 사용하세요. 기본 생성, 배포와 QR에는 별도 패키지가 필요 없습니다.

```sh
git clone https://github.com/ARTHONG1/ttok-slides.git
cd ttok-slides/skills/ttok-slides
node scripts/draft.mjs assets/examples/meeting.json preview.html
node scripts/deliver.mjs assets/examples/meeting.json pack
```

결과 폴더의 `delivery.json`에서 검사 결과를 확인하세요. 공개를 허가받은 경우에만 새 결과 폴더 이름으로 `--public-24h`를 추가하세요. 공개본을 확인한 뒤 주소, 만료 시각, 휴대폰용 PNG와 인쇄용 SVG를 생성합니다. 수정본을 공개할 때는 새 주소와 QR을 사용하세요.

**2.0 변경 사항**　기본 파일명은 `presenter.html`과 `audience.html`입니다. 시간과 활동이 있는 수업은 `--lesson`을 지정하면 수업 검사와 기존 파일명 `teacher.html`, `student.html`을 사용합니다.

[스킬 지침](skills/ttok-slides/SKILL.md) · [발표 설계](skills/ttok-slides/references/design.md) · [원고 형식](skills/ttok-slides/references/authoring.md) · [브라우저 사용법](skills/ttok-slides/references/portable.md) · [공개 배포](skills/ttok-slides/references/publishing.md)

도움이 됐다면 ⭐로 저장해 두세요. 개선 제안과 재현 가능한 오류는 [Issues](https://github.com/ARTHONG1/ttok-slides/issues)에 남겨 주세요. 비공개 원고는 제외해 주세요.

코드와 포함된 발표 예제에는 [MIT 라이선스](LICENSE)를 적용합니다. [QR 라이브러리](skills/ttok-slides/scripts/vendor/LICENSE)는 자체 MIT 고지를 따릅니다. 링크한 원작과 그 미리보기의 권리는 각 저작권자에게 있습니다.
