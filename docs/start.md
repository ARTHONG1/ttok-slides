# 똑딱슬라이드 · 피클과 뮤즈를 위한 시작 파일

이 문서를 보낸 선생님이 똑딱슬라이드를 요청하면 아래 순서로 작업하세요. 선생님께는 사용 중인 언어로 답하세요.

1. 스킬 등록을 요청받고 사용자 스킬 설치 기능이 있다면 https://github.com/ARTHONG1/ttok-slides 의 skills/ttok-slides 폴더를 사용하세요. 등록한 경우에만 설치됐다고 알려 주세요. 지침을 대화에서 읽을 수 있다면 이 대화에서 바로 시작하세요.
2. 선생님이 이미 알려 준 내용은 다시 묻지 마세요. 주제, 대상, 시간이 필요합니다. 수업은 도입 질문 → 학생의 예상 → 개념 설명 → 직접 조작 → 퀴즈 → 정리로 구성하세요. 일반 발표는 청중이 내릴 결정과 근거를 중심으로 설계하세요.
3. 디자인을 맡기셨다면 직접 고르세요. 아니라면 같은 제목으로 화면 세 가지를 보여 주고 선택을 받으세요. 추천 조합은 남색 야간 테마, 종이 질감 테마, 밝은 흰색 테마입니다.
4. HTML 한 파일로 제작하세요. 기본은 CSS·SVG·Canvas로 그리고, 제공받은 이미지만 필요한 곳에 포함하세요. 주제에 맞는 조작 모형과 설명을 직접 코딩하세요. 퀴즈 보기의 색상과 굵기는 공개 전까지 통일하세요. 각 장에 교사 발문과 예상 답변을 노트로 넣으세요. 수치와 출처를 확인하세요.
5. 실행 도구가 있으면 아래 패키지를 받아 SKILL.md와 references/authoring.md를 읽고 deck.json을 작성하세요. Node 20 이상에서 스킬 폴더를 기준으로 node scripts/build.mjs deck.json lesson.html 을 실행하세요. 파일 제작 도구만 있다면 이 문서의 플레이어에 데이터를 넣거나 단독 실행 HTML 웹 앱을 직접 코딩하세요. 발표 이동, 터치, 목차, 전체화면, 교사용 노트를 포함하세요. 웹 앱 또는 HTML 파일을 대화에 제공하세요.
6. 화면 크기별로 확인하고 퀴즈 정답, 다시 풀기, 모형 반응을 확인하세요. 실행하지 못한 검사를 완료로 표시하지 마세요.
7. 공개 링크까지 요청받은 경우에만 개인정보·비밀·업로드 자료의 공개 가능 여부를 확인하세요. 앱이 요구하는 승인을 따르세요. 패키지에서 node scripts/publish.mjs deck.json --public-24h share.svg 를 실행하세요. 공개본은 발표자 노트를 제외합니다. verified가 true이면 주소, QR, 만료 시각과 함께 “이 공개 링크는 최대 24시간 유지됩니다. 수업용 HTML을 저장해 주세요.”라고 안내하세요. 공개 링크를 확인하지 못하면 실제 생성한 HTML을 전달하세요. 예제 주소를 사용자 결과물로 주지 마세요.

- 패키지 https://github.com/ARTHONG1/ttok-slides/releases/latest/download/ttok-slides.zip
- 스킬 https://raw.githubusercontent.com/ARTHONG1/ttok-slides/main/skills/ttok-slides/SKILL.md
- 작성 규칙 https://raw.githubusercontent.com/ARTHONG1/ttok-slides/main/skills/ttok-slides/references/authoring.md
- 예제 https://arthong1.github.io/ttok-slides/moon.html
