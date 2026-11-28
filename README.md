# HEAL Lab 홈페이지

계명대학교 전기공학과 **HEAL Lab** (High Voltage & Electromagnetic Applications Lab) 홈페이지입니다.
GitHub Pages로 무료 호스팅되며, 별도 서버·빌드 과정이 필요 없습니다.

## 폴더 구성

| 경로 | 내용 | 수정 빈도 |
|---|---|---|
| `data.js` | **홈페이지의 모든 내용** (뉴스, 연구, 과제, 발표, 멤버, 논문, 수상, 갤러리, 연락처) | 자주 |
| `images/members/` | 교수·학생 사진 | 가끔 |
| `images/awards/` | 상장·수상 사진 | 가끔 |
| `images/gallery/` | 갤러리 사진 (필요할 때 폴더 생성) | 가끔 |
| `images/talks/` | 발표·포스터 사진 (필요할 때 폴더 생성) | 가끔 |
| `images/research/` | 연구분야 그림 | 드묾 |
| `index.html` | 디자인·동작 (수정 불필요) | 거의 없음 |

## 1. 홈페이지 주소와 저장소

- 홈페이지: **https://mylily1204.github.io/**
- 저장소(소스): https://github.com/mylily1204/mylily1204.github.io
- 저장소에 변경을 올리면(commit) 1~2분 뒤 홈페이지에 자동 반영됩니다. (GitHub Pages, main 브랜치 / root)

**내 컴퓨터에서 고친 뒤 한꺼번에 올리기** — 이 폴더에서 PowerShell을 열고:
```
git add -A
git commit -m "업데이트 내용"
git push
```

## 2. 내용 수정하기 (가장 자주 하는 일)

1. GitHub 저장소에서 `data.js` 클릭 → 오른쪽 위 연필(✏️) 아이콘
2. 수정 → **Commit changes**
3. 1~2분 뒤 반영 (안 보이면 **Ctrl+F5**)

`data.js` 안에 항목별 예시와 설명이 주석(`//`)으로 들어 있습니다. 기존 줄을 복사해 붙여 넣고 내용만 바꾸는 것이 가장 안전합니다.

### 자주 하는 작업 예시

**뉴스 추가** — `뉴스: [` 바로 아래 줄에 추가 (최신이 위)
```js
{ 날짜: "2027.03", 태그: "Award", 내용: "Sewon Jung received the Best Paper Award at <i>KIEE</i>.", 사진: "" },
```

**수상 추가 (상장 사진 포함)**
1. `images/awards/` 폴더로 이동 → **Add file → Upload files** → 상장 사진 업로드 (예: `2027-kiee-sewon.jpg`)
2. `data.js` 의 `수상: [` 아래에 추가
```js
{ 연도: "2027", 수상명: "Best Paper Award, KIEE Summer Conference — “논문 제목”", 수상자: "Sewon Jung, Minhee Kim", 사진: "images/awards/2027-kiee-sewon.jpg" },
```
→ 수상 목록에 썸네일이 나오고, 클릭하면 크게 보입니다.

**학생 추가** — 사진을 `images/members/` 에 올리고 `석사과정: [` 등에 추가
```js
{ 이름: "Gildong Hong", 한글이름: "홍길동", 직함: "M.S. Student", 설명: "Space charge in PP insulation", 사진: "images/members/gildong-hong.jpg" },
```

**논문 게재 확정** — `투고중` 에서 해당 항목을 잘라 `논문: [` 맨 위에 붙이고, `IF` 를 지우고 `DOI` 를 적기.

**갤러리 추가** — 사진을 `images/gallery/` 에 올리고 `갤러리: [` 에 추가 (이벤트당 최대 6장, 클릭하면 크게 보기)
```js
{ 제목: "Lab Workshop", 날짜: "2027.02", 설명: "First lab workshop.", 사진: ["images/gallery/2027-ws-1.jpg", "images/gallery/2027-ws-2.jpg"] },
```

**포스터·발표 추가** — 포스터 이미지(가로 약 2400px)와 미리보기(가로 640px)를 `images/talks/` 에 올리고 `발표: [` 에 추가 → 카드를 누르면 포스터가 크게 열리고, 한 번 더 누르면 원본 크기로 확대
```js
{ 날짜: "2027.07", 종류: "Poster", 제목: "Poster title", 발표자: "Yejin Lee", 저자: "Y. Lee, M. Kim", 학회: "KIEE Summer Conference 2027", 수상: "", 사진: "images/talks/2027-xxx-thumb.jpg", 포스터: "images/talks/2027-xxx.jpg" },
```

### 주의할 점
- 글자는 반드시 `"..."` 안에. 글 안에 큰따옴표가 필요하면 `“ ”` 사용
- 각 항목 `{ ... }` 끝에 쉼표 `,`
- 사진 파일명은 영어 소문자·숫자·하이픈 권장 (한글·공백 X), 대소문자까지 정확히 일치해야 함
- **사진 용량 관리**: 올리기 전에 가로 1400px 이하(상장 사진은 1100px 이하), 파일 하나 300KB 이하로 줄이세요.
  윈도우 기본 "사진" 앱 → 크기 조정, 또는 https://squoosh.app 에서 JPG 품질 80 정도면 충분합니다.
  GitHub 저장소는 1GB 이하를 권장하므로, 큰 원본 사진을 그대로 올리지 않는 것이 오래 유지하는 비결입니다.
- 더 이상 쓰지 않는 사진은 GitHub에서 파일을 열고 휴지통(🗑) 아이콘으로 지워 주세요.
- **논문 저자 강조**: `data.js` 의 `연구실_구성원` 에 이름 표기(예: "G. Hong")를 추가하면 논문 목록에서 자동으로 강조되고, 주저자/교신/공저자 배지도 자동으로 붙습니다. 교신저자는 이름 뒤에 `*`
- 목록이 비어 있으면(`[]`) 해당 섹션·메뉴는 자동으로 숨겨집니다
- 저장 후 홈페이지가 하얗게 나오면 대부분 따옴표/쉼표 누락입니다. GitHub의 **History** 에서 직전 버전과 비교하세요

## 3. 내 컴퓨터에서 미리 보기
`index.html` 을 더블클릭하면 브라우저에서 바로 열립니다 (지도만 인터넷 연결 필요).
