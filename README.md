# 똑딱슬라이드  ·  Ttok Slides

**피클과 뮤즈에게 수업을 부탁하면, 브라우저에서 바로 발표할 수 있는 HTML을 만드는 AI 에이전트 스킬입니다.** 학생은 직접 모형을 움직이고 퀴즈를 풀어요. 선생님은 한 파일에 담긴 수업 자료와 발표자 노트를 갖게 됩니다.

[**시작 문장 복사하기 ↗**](https://arthong1.github.io/ttok-slides/)　·　[스킬 ZIP](https://github.com/ARTHONG1/ttok-slides/releases/latest/download/ttok-slides.zip)　·　[English](README.en.md)　·　[MIT](LICENSE)

## 1. 피클이나 뮤즈에 이 문장을 보내세요

```text
똑딱슬라이드 스킬을 설치해 줘. 설치 기능이 없으면 아래 가이드를 읽고 이 대화에서 사용해 줘.
준비되면 수업 주제와 대상, 발표 시간을 물어봐 줘.
https://arthong1.github.io/ttok-slides/start.md
https://github.com/ARTHONG1/ttok-slides
```

- **피클**에서는 위 문장을 보낸 뒤 “똑딱슬라이드로 수업 자료 만들어 줘”라고 이어 가세요.
- **뮤즈**에서는 [시작 파일](https://github.com/ARTHONG1/ttok-slides/releases/latest/download/start.md)을 대화에 첨부하고 “이 파일의 방식으로 HTML 웹 앱을 만들어 줘”라고 해도 됩니다.
- 새 대화에서 스킬이 보이지 않으면 시작 문장을 다시 보내세요. 설치·파일 실행·외부 공유 권한은 앱마다 다릅니다.

## 2. 내 수업을 말해 주세요

```text
초등 6학년 과학 심화 수업으로 ‘달은 왜 매일 다른 모양으로 보일까요?’를
20분, 9장으로 만들어 줘. 첫 장 디자인을 세 가지 보여 주면 고를게.
달을 움직이면 지구에서 보는 모양도 바뀌게 해 줘.
퀴즈는 정답을 공개할 때까지 색으로 힌트를 주지 말고,
각 장의 노트에는 내가 던질 질문과 아이들의 예상 답변을 적어 줘.
완성되면 교사용 HTML과 노트를 뺀 학생용 HTML을 각각 첨부해 줘.
```

| 원하는 것 | 이어서 보낼 문장 |
|---|---|
| 첫 시안부터 완성까지 | “디자인은 알아서 골라서 바로 완성해 줘.” |
| 부분 수정 | “5쪽에 보름달로 바로 가는 버튼을 추가해 줘. 나머지는 유지해 줘.” |
| 오프라인 발표 | “인터넷 없이 열리는 HTML 한 파일과 수정용 원본을 줘.” |
| 링크와 QR | “개인정보는 제외하고 학생용 자료를 24시간 공개해 줘. 주소, QR 이미지, 만료 시각과 QR 버튼이 있는 교사용 HTML도 줘.” |

공개 배포에는 [here.now](https://here.now/docs)를 사용합니다. 외부 실행과 업로드가 가능한 환경에서 별도 호스팅 로그인 없이 링크를 만들 수 있어요. **누구나 열 수 있고 최대 24시간 후 만료됩니다.** 원본 HTML은 미리 저장하세요. 배포 스크립트는 노트를 제외하지만 본문, 사진, 퀴즈 정답은 공개될 수 있습니다. 학생 개인정보와 비공개 자료를 넣지 마세요.

## 3. 완성된 발표자료를 열어보세요

| [AI 에이전트와 바이브코딩](https://arthong1.github.io/ai-agent-vibecoding/) | [달은 왜 매일 다른 모양으로 보일까요?](https://arthong1.github.io/ttok-slides/moon.html) |
|---|---|
| [![고래 3D 시뮬레이션](docs/whale.jpg)](https://arthong1.github.io/ai-agent-vibecoding/#30) | [![달의 위상 수업 표지](docs/moon.jpg)](https://arthong1.github.io/ttok-slides/moon.html) |
| **제작자가 직접 만든 원작 · 40장** | **이 스킬로 만든 수업 예제 · 9장** |
| [30쪽 고래 시연](https://arthong1.github.io/ai-agent-vibecoding/#30) · [38쪽 전송 항목 퀴즈](https://arthong1.github.io/ai-agent-vibecoding/#38) | [5쪽 달 움직이기](https://arthong1.github.io/ttok-slides/moon.html#5) · [7쪽 확인 문제](https://arthong1.github.io/ttok-slides/moon.html#7) · [HTML 받기](https://github.com/ARTHONG1/ttok-slides/releases/latest/download/moon.html) |

첫 번째 교안에서 영감을 얻어 이 스킬을 만들었습니다. 두 번째 교안은 [수업 원고](skills/ttok-slides/assets/examples/moon.json)와 [모형 코드](skills/ttok-slides/assets/examples/moon-lab.html)를 합쳐 만든 약 32KB의 HTML입니다. 과학 내용은 [NASA의 달 설명](https://science.nasa.gov/moon/top-moon-questions/)을 참고했습니다. 달의 위치, 거리, 밝기는 수업용으로 단순화했어요.

**발표 조작**　← → 또는 좌우 스와이프로 이동 · F 전체화면 · N 노트 · O 목차와 테마 · 첫 장과 끝 장은 Home과 End

### 수학 수업도 열어 보세요

[![2/3와 3/5를 같은 단위로 잘라 보는 수학 수업](docs/fractions.jpg)](https://arthong1.github.io/ttok-slides/fractions.html)

[6장 전체 보기](https://arthong1.github.io/ttok-slides/fractions.html) · [3쪽 막대 조작하기](https://arthong1.github.io/ttok-slides/fractions.html#3) · [원고와 교사 발문](skills/ttok-slides/assets/examples/fractions.json)

### 다른 주제에도 이렇게 요청하세요

> **수학**　초등 5학년에게 분모가 다른 분수를 설명할 거야. 같은 크기의 두 막대를 나누고 색칠해서 2/3와 3/5를 비교하는 활동을 넣어 줘.

> **교사 연수**　신규 교사를 위한 15분 발표야. 가상의 학생 답안에서 AI에 보내도 될 항목을 직접 선택하는 실습을 넣어 줘. 실제 학생 자료는 쓰지 마.

> **발표·회의**　독서 프로그램 운영안을 5분 동안 설명할 거야. 일정, 예상 비용과 결정할 안건을 6장에 담아 줘. 제공한 자료에 없는 숫자는 만들지 마.

## 다른 AI 에이전트와 개발자

[Agent Skills](https://agentskills.io/) 호환 도구에서는 다음 명령으로 설치하거나 [스킬 폴더](skills/ttok-slides)를 사용하세요.

```sh
npx skills add ARTHONG1/ttok-slides --skill ttok-slides
```

저장소에서 직접 실행할 때는 Node.js 20 이상만 있으면 됩니다. 별도 패키지 설치 없이 아래 명령으로 수업을 만들 수 있어요.

```sh
git clone https://github.com/ARTHONG1/ttok-slides.git
cd ttok-slides
node --test tests/*.test.mjs
cd skills/ttok-slides
node scripts/draft.mjs assets/examples/moon.json preview.html
node scripts/deliver.mjs assets/examples/moon.json classroom --lesson
```

교사용 `classroom/teacher.html`에는 발표 노트와 장별 시간이 있고, `classroom/student.html`에는 학생이 볼 자료만 들어 있습니다. `delivery.json`에서 검사 결과를 확인하세요. 학생용 파일을 공개할 때는 새 폴더 이름과 `--public-24h` 옵션을 사용하세요.

공개본이 확인되면 **교사용 HTML 오른쪽 위 QR 버튼**에서 주소 복사, QR 저장과 만료 시각 확인이 가능합니다. 휴대폰에는 `qr.png`, 인쇄에는 `qr.svg`를 쓰세요. 코드는 공개 자료에 교사용 노트를 넣지 않습니다. 수정 후에는 새 주소와 QR을 함께 배포하세요.

[수업 설계와 검토](skills/ttok-slides/references/design.md) · [제작 규칙](skills/ttok-slides/references/authoring.md) · [공개 배포](skills/ttok-slides/references/publishing.md) · [스킬 지침](skills/ttok-slides/SKILL.md)

수업 아이디어나 개선점을 [Issues](https://github.com/ARTHONG1/ttok-slides/issues)에 남겨 주세요. 수업에서 유용했다면 ⭐로 저장해 두세요.

코드와 달·분수 수업 예제에는 [MIT 라이선스](LICENSE)를 적용합니다. [QR 코드 라이브러리](skills/ttok-slides/scripts/vendor/LICENSE)는 별도 MIT 고지를 따릅니다. 링크한 기존 교안과 해당 미리보기의 권리는 각 저작권자에게 있습니다.
