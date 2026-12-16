# 제작 방식의 출처 · Design acknowledgements

똑딱슬라이드 3.0은 아래 다섯 공개 스킬의 설계 방법을 참고해 발표 제작 과정에 결합했습니다. 링크는 검토한 원문의 버전으로 고정했습니다. 각 원문에는 해당 프로젝트의 이용 조건이 적용됩니다.

다섯 스킬의 원문, 소스 코드, 템플릿, 그래픽은 패키지에 복제하지 않았습니다. 제작 지침과 실행 코드는 똑딱슬라이드용으로 새로 작성했습니다. 외부 스킬을 자동 설치하거나 호출하지 않으며, 원작자와의 공식 제휴를 뜻하지 않습니다.

Ttok Slides integrates design and workflow ideas from the five projects below. The source links point to the revisions reviewed. We wrote the instructions, examples and implementation independently. The five upstream skills are neither bundled nor required at runtime. No affiliation or endorsement is implied.

| 원작과 작성자 | 참고한 방식 | 똑딱슬라이드에서의 적용 |
|---|---|---|
| [Frontend Slides](https://github.com/zarazhangrui/frontend-slides/blob/fb5b0373761f0e20d3bd977cf08937b78ac63909/plugins/frontend-slides/skills/frontend-slides/SKILL.md) · [zarazhangrui](https://github.com/zarazhangrui/frontend-slides) | 실제 원고로 디자인 선택지를 보여 주는 방법 | 한 장면을 구도가 다른 세 원고로 제작해 비교합니다. [시안 생성기](scripts/draft.mjs)와 [시각 설계](references/visual-design.md)에서 사용합니다. |
| [Frontend Design](https://github.com/anthropics/skills/blob/41bbe19d1a1a7eaab5e7bb9050a417e5c6cffc8f/skills/frontend-design/SKILL.md) · [anthropics](https://github.com/anthropics/skills) | 주제에 근거한 시각적 방향과 제작 후 재검토 | [시각 설계](references/visual-design.md)에서 대상과 소재를 보고 화면의 중심과 여백, 활자를 정합니다. [첫 손님](assets/examples/writing.json)이 예입니다. |
| [Playground](https://github.com/anthropics/claude-plugins-official/blob/4e459fbe7425a1880142a1b919cd62d719f657f4/plugins/playground/skills/playground/SKILL.md) · [anthropics](https://github.com/anthropics/claude-plugins-official) | 독립형 HTML에서 조작과 결과가 바로 연결되는 방식 | [시뮬레이션 설계](references/simulation.md)에서 상태, 계산, 표시를 분리합니다. [대기 시간 실험](assets/examples/staff.html)과 [검사 실행기](scripts/rehearse.mjs)를 직접 개발했습니다. |
| [Impeccable](https://github.com/pbakaus/impeccable/blob/e81dfa807df36b00ac5f10a8a66f2c8d8eefa623/.agents/skills/impeccable/SKILL.md) · [pbakaus](https://github.com/pbakaus/impeccable) | 디자인 비평과 기술 검사의 구분 | [검토 절차](references/quality.md)에서 표현과 내용의 전달력을 먼저 살피고, [브라우저 검사](scripts/screen.mjs)로 동작과 화면을 점검합니다. |
| [Visual Explainer](https://github.com/nicobailon/visual-explainer/blob/916b21212eac7ed002d00ef5dd12695099775521/plugins/visual-explainer/SKILL.md) · [nicobailon](https://github.com/nicobailon/visual-explainer) | 설명할 관계에 맞는 도식 선택 | [시각화 원칙](references/visualization.md)과 [주문 패턴 비교](assets/examples/arrivals.html)에서 같은 축 위에 여러 상황을 보여 줍니다. |

## 직접 제작한 참고 발표

[AI 에이전트와 바이브코딩](https://arthong1.github.io/ai-agent-vibecoding/)은 ARTHONG1이 만든 원작입니다. 한 발표 안에서도 목적에 따라 시연과 참여 활동을 다르게 사용하는 사례입니다. 해당 발표와 미리보기의 권리는 각 권리자에게 있습니다.

## 함께 배포하는 라이브러리

QR 생성에는 Kazuhiko Arase의 [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) 1.4.4를 포함합니다. [원 저작권과 MIT 고지](scripts/vendor/LICENSE)는 소스와 배포 패키지에 들어 있으며 브라우저 변환기에도 포함됩니다. 이는 위 다섯 스킬을 참고한 방식과 별개입니다.
