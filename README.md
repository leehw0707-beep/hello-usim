# HelloUSIM (헬로유심) — 10개국어 정적 홈페이지 + /plans · /centers(75곳) · 약관 3종 + 거점 지역 7곳 + 자체 /blog

외국인 전문 선불유심 브랜드 **헬로유심(HelloUSIM)** 전용 사이트입니다. 순수 정적 HTML/CSS/JS이며 **Cloudflare Pages(`https://hello-usim.pages.dev`)**에 GitHub `main` 연결로 자동 배포됩니다(폴더째 또는 zip 드래그앤드롭도 가능).

## 구성
- `index.html` — **메인 랜딩 — 2026-12-23 럭셔리 리디자인 라이브**: 딥 슬레이트 서울 야경 히어로(데스크톱 5초 루프 영상 + 모바일 9:16 Ken Burns) · **1줄 2027 신년 바 `#pbar`(K망 후불 +10GB · 2027.1.1~)** · 온라인 개통 판매점 엠블럼 · 신뢰 스트립 4항목 · 3단계 스크롤 스토리 · 10초 체크 · 요금제 3종 · 75거점 · FAQ · 푸터 · 모바일 퀵바 · 채널톡. 홈 전용 `assets/styles.css` · `assets/app.js` · `assets/i18n.js`(10개국어 252키) · `assets/hero-seoul*.jpg` · `assets/hero-seoul-loop-web.mp4` · `assets/card-*.jpg` · OG `assets/og-hellousim-20261223.jpg`(1200×630)
- `plans.html` — **`/plans` 외국인 맞춤 요금제**: 여권(Passport, 3/7/30/90일) vs ARC(외국인등록증, 30일·장기·무제한) 비교표 + 서류·기간 선택 탭 + 확인된 30일 요금제 3종(12,100 / 17,000 / 39,600원, 유심 약 8,800원) + 후기 할인 섹션(10개국어 사전) + FAQ 5
- `centers.html` — **`/centers` 방문센터 75곳**(16개 시·도): 한글·English 지점명, 권역 탭 8+전체(서울 15 · 경기·인천 18 · 부산·울산·경남 13 · 대구·경북 9 · 대전·충청 8 · 광주·전라 6 · 강원 4 · 제주 2) + 검색 + 초기화 + 카드별 **방문예약 문자**(`[HelloUSIM Center Booking] / Center: …`) + 카톡
- `terms.html` · `privacy.html` · `refund.html` — **약관 3종**(한국어·English 병기). 이용약관(10조+사업자 정보 안내) · 개인정보처리방침(로컬 저장소 `hellousim-lang`·제3자 제공·위탁 명시) · 환불·해지 정책(앤텔레콤 이용약관 제23조 5항·45일 자동해지·일시정지·후불 해지)
- `paju.html` `geumchon.html` `unjeong.html` `ilsan.html` `goyang.html` `gimpo.html` `eunpyeong.html` — **거점 지역 랜딩 7장** (한국어·English 병기, 거점별 10초 서류 자가진단 · 동네별 안내 · FAQ · 인근 지역 링크)
- `blog.html` — **자체 가이드 블로그 `/blog`** (한국어·English 병기 글 목록 · 빠른 숫자 표(유심 8,800원·요금제 3종·첫 결제) · 거점 7곳 링크 · 카톡/문자/개통 CTA)
- `blog/korea-prepaid-usim-guide.html` — 글 1 「한국유심 개통 방법 — 외국인 여권·ARC 선불폰 10분 정리」 (여권 vs ARC 비교표 · 요금제 표 · 4단계 · FAQ 6 · 거점 7 링크)
- `blog/airport-vs-city-sim.html` — 글 2 「공항 유심 vs 시내 개통 — 처음 3일을 아끼는 선택」 (판단 기준 3가지 · 서류별 경로표 · 첫 결제 예시 · 90일 규정 · 상황별 표 · FAQ 4)
- `blog/incheon-airport-sim-same-day.html` — 글 3 「인천공항 유심 당일구매 — 3가지 방법과 체류 기간별 선택」（네이버 2호 글과 같은 주제를 다른 제목·요약·FAQ로 다시 쓴 한영 병기 글 · 방법 비교표 · 공항 부스 4체크 · 편의점 유심·온라인 10분 · 75개 센터 권역표 · 첫 결제표 · FAQ 6 · 출국 전 체크리스트）
- `guide/self-open.html` — **`/guide/self-open`** 셀프개통 13단계 실제 화면(웹p 13장) · 상단 `Last updated 2026-12-18 · N-Telecom Guide` + **결론부터 ①②③** 박스
- `guide/errors/index.html` — **`/guide/errors`** 외국인 개통 오류 **15종**(여권 4 · ARC 4 · 안면인증 3 · 유심·단말 4) · 검색창 + 빠른 키워드 8 + 카테고리 탭(All/Passport/ARC/Face/USIM) · 카드마다 **증상 → 원인 → 해결 3줄** · 상단 결론부터 ①②③ · FAQ 5
- `sitemap.xml` — **19 URL**(`/` + 거점 7 + `/blog` + 글 2 + `/guide/self-open` + `/guide/errors` + `/dealers/sample` + **`/plans` `/centers` `/terms` `/privacy` `/refund`**) · `robots.txt` — `https://hello-usim.pages.dev/` 기준
- `_redirects` — **Cloudflare Pages용 301 정규화 37규칙**(200 리라이트 없음). Cloudflare Pages가 HTML 확장자 제거(clean URL: `/paju` → `paju.html` 200, `/paju.html` → `/paju` 308)와 디렉터리 인덱스(`/guide/errors` → `/guide/errors/` 308)를 자동 처리하므로, Netlify식 `200` 리라이트(`/paju /paju.html 200`)는 Pages의 308과 맞물려 무한 루프를 만든다 → 제거. 이 파일은 중복 URL(`/xxx.html` · `/xxx/`)을 정규 URL(`/xxx`)로 301 정규화만 한다(`/index.html / 301`, `/guide/errors /guide/errors/ 301`, 17개 페이지 × `.html`·`/` 2줄)
- `styles.css` — 디자인 (틸 `#0284C7` + 코랄 `#F97316`) + 거점 페이지용 블록 + **파일 끝 `UPGRADE 2026-12-18` 블록**(모바일 햄버거 · 후기 할인 · /plans · /centers · 약관 3종 · 신뢰 배지 띠 · 푸터 정비) — `../hellousim-build/upgrade_2026_12_18.css`에서 붙는다
- `nav.js` — 모바일 햄버거 메뉴(≤1199px): 열기/닫기 · Escape(포커스 복귀) · 배경 클릭 · 링크 이동 · 리사이즈로 닫힘, 열린 동안 `body.menu-open` 스크롤 잠금
- `blog.css` — `/blog` 전용 스타일(글 카드 · 본문 타이포 · 표 가로 스크롤 · 목차 · 강조 박스). `styles.css`는 건드리지 않는다
- `script.js` — **모든 페이지에 로드**: 언어 전환(전체 문구 교체, `html lang`, `<title>`, meta description — `.lang-btn`이 있는 페이지에서만), 서류 체크 인터랙션(**선택한 서류를 문자 본문에 자동 입력**), PC 문자 예약 안내 팝업(`SMS-PC-MODAL`)
- `i18n.js` — 10개국어 번역 사전 **125키** (원본: `../hellousim-build/translations.json`, `build-i18n.py`로만 생성). 2026-12-18에 `navCenters` · `plansMore` · 후기 할인 12키(`rv*`) 추가, 긴 메뉴 번역(vi·ru·uz·th·id) 축약, `updatedLabel` 2026-12-18 갱신
- `assets/hellousim-logo.png` — 브랜드 마스코트 로고 (3D 마스코트 v5 · 640×640 · 원형 PNG, 헤더·히어로·푸터)
- `assets/favicon.png` · `assets/apple-touch-icon.png` — 파비콘(64px) · iOS 홈화면 아이콘(180px), 같은 마스코트

## 지원 언어 (10)
🇺🇸 English `en` · 🇨🇳 中文 `zh` · 🇻🇳 Tiếng Việt `vi` · 🇹🇭 ไทย `th` · 🇺🇿 Oʻzbekcha `uz` · 🇳🇵 नेपाली `ne` · 🇮🇩 Bahasa Indonesia `id` · 🇰🇭 ភាសាខ្មែរ `km` · 🇷🇺 Русский `ru` · 🇰🇷 한국어 `ko`

- 언어 선택 순서: 주소의 `?lang=vi` → 브라우저에 저장된 선택 → 브라우저 언어 → English
- 특정 언어 링크 공유: `https://<사이트주소>/?lang=vi` (예: 블로그 상단 배너를 언어별로 연결할 때)
- **거점 지역 7장은 번역 스크립트 없이 한국어+English 병기**로 고정했습니다(외국인 손님이 두 언어를 함께 보고, 검색엔진에는 한국어·영어가 같이 잡히도록).

## 거점 지역 페이지 — 사실 기준
- 여권만 있으면 **파주 금촌 매장 방문**(여권 원본, 90일 규정, ARC 발급 시 정보 변경)
- ARC + 한국 본인인증(PASS·카카오·토스·은행 계좌)이 있으면 **비대면 개통** · 유심은 금촌 수령 또는 우편
- 신규 개통 **매일 08:00~21:50 (KST)** · 유심 약 **8,800원** · 요금제 **12,100 / 17,000 / 39,600원**
- 매장 위치는 "파주 금촌, 오시는 길은 카톡 안내"로만 표기(가짜 주소·후기 없음)
- 거점별 10초 자가진단: ①서류(ARC/여권) → ②한국 본인인증 유무 → ③수령 방식(매장/온라인) → 판정 3종(매장 방문 필요 / 온라인 가능 / 매장이 가장 빠름) + 카톡·문자 CTA
  - 온라인이 불가능한 조합(여권만, ARC+인증 없음)에서는 결과에 온라인 개통 버튼을 노출하지 않습니다.
- 문자(`sms:01077034456?body=`) 본문에 **지역명이 자동 입력**됩니다: `Area: 파주(Paju)`

## 연결된 연결 채널
- 네이버 블로그: https://blog.naver.com/hello-usim
- 카카오톡 1:1 상담: https://pf.kakao.com/_ZgTDX/chat (친구 추가: https://pf.kakao.com/_ZgTDX/friend)
- 문자(SMS): 010-7703-4456 (`sms:01077034456?body=[HelloUSIM SIM inquiry]...` — `tel:` 없음)
- 온라인 개통 페이지: https://www.n-telecom.co.kr/saebom

## 생성·검증 스크립트 (`../hellousim-build/`)
- **`build_upgrade_2026_12_18.py`** — 이번 업그레이드 생성기(재실행 안전): i18n 패치 → CSS 블록 → nav.js → 새 페이지 5장 → 기존 14페이지 패치 → sitemap·redirects. 입력: `upgrade_pages_2026_12_18.py`(centers·plans) · `upgrade_legal_2026_12_18.py`(약관 3종) · `upgrade_2026_12_18.css` · `nav.js` · `i18n-patch-2026-12-18.json`
- `region-data.py` — 거점 7곳 문구 원본(한/영) · `build-region-pages.py` — 7장 HTML + `sitemap.xml` + `robots.txt` + `_redirects` 생성
- `build-blog.py` — `blog.html` + `blog/*.html` + `blog-pages.json`(URL·리다이렉트 목록) 생성, `sitemap.xml`·`_redirects`에 `/blog`를 더한다(기존 URL 보존)
- `build-i18n.py` — `translations.json` → `i18n.js` 재생성(키·언어 정합성 검사)
- `verify-site.py` — 메인 10개국어 × 데스크톱/모바일 전수 검증
- `verify-regions.py` — 8페이지 콘솔/링크/넘침/`tel:`/자가진단 3경로/sitemap·robots·_redirects 검증
- `verify-blog.py` — `/blog` 3장 콘솔/넘침/`tel:`/JSON-LD(Article·FAQPage)/목차 anchor/거점 링크/sitemap·_redirects 검증
- `verify-errors.py` — `/guide/errors` 15장 카드·탭 15/4/4/3/4·검색/칩/초기화/빈 결과·상단 3종 세트·메뉴(7개 링크)·sitemap·_redirects·JSON-LD + 6페이지 × 1280/390 브라우저 검증

## 배포 방법 (Cloudflare Pages — `https://hello-usim.pages.dev`)
1. Cloudflare 대시보드 → Workers & Pages → `hello-usim` 프로젝트 → GitHub `leehw0707-beep/hello-usim` `main` 연결(푸시하면 자동 배포)
2. 또는 대시보드 **Create deployment / Direct Upload**에 `hellousim-site` 폴더(또는 `hellousim-site.zip`) 업로드
3. 배포 후 확인: `/` · `/centers` · `/plans` · `/terms` · `/privacy` · `/refund` 200, `/p**aju**` 등 clean URL 200, `/paju.html`·`/paju/` → 301 `/paju`, 10개 언어 버튼, 카카오톡/문자 버튼
- 2026-12-18에 기존 Netlify 사이트에서 Cloudflare Pages로 이전 — 사이트 안의 모든 절대 URL(canonical · og:url · JSON-LD · sitemap · robots.txt)을 `https://hello-usim.pages.dev`로 교체

## 2026-12-18 업그레이드 — 친구모바일식 전면 개편
- **[종료 2026-12-31] 후기 인증 첫 충전 10% 지원 섹션(`#review`)**: 홈과 `/plans`에 「🎉 오픈 기념 연말 한정 이벤트(2026-12-31까지) — 30일 이상 개통 후 후기 인증 시 첫 충전금 10% 지원(첫 충전 1회 한정 · 1인 1회)」. 구글 리뷰·인스타그램 스토리·카톡 후기 중 1가지, 파주 개통이든 전국 75개 방문센터 개통이든 카톡으로 직접 처리. 10개국어 번역 키(`rvEyebrow` `rvEvent` `rvTitle` `rvSub` `rvStep1T/D` `rvStep2T/D` `rvStep3T/D` `rvNote` `rvCta` `rvCtaSms`). `/plans`에서는 `#review`만 10개국어 사전을 적용(페이지 나머지는 한/영 병기)
- **`/plans`**: 여권(3/7/30/90일) vs ARC(30일·장기·무제한) — 비교표 · 서류/기간 선택 탭 · 확인된 요금 3종(12,100 / 17,000 / 39,600원, 유심 약 8,800원, 첫 결제 20,900 / 25,800 / 48,400원) · **확인되지 않은 3·7·90일 가격은 적지 않고** 문자·카톡 문의(기간 자동 입력) · FAQ 5
- **`/centers`**: 앤텔레콤 대리점 **75곳**(`saebom/centers-2026-12-18.json`) — 한글·English 지점명 · 권역 탭 8+전체 · 검색(공백 AND, 한/영) · 초기화 · 빈 결과 안내 · 카드별 방문예약 문자(`sms:01077034456`, `[HelloUSIM Center Booking] / Center: … / Date / time / Passport or ARC`) + 카톡
- **상단 메뉴 1번 = 방문센터 · Centers** (19페이지 전부). index 메뉴 Plans → `./plans.html`. 1200~1440px 메뉴 컴팩트 조정으로 10개 언어 모두 1280px 한 줄 유지
- **모바일 햄버거(≤1199px)**: 모든 페이지 헤더에 `#navToggle` + `#mobileMenu`, 640px 이하는 헤더 카톡 버튼을 숨겨 `브랜드 + ☰`만 표시
- **히어로 아래 협력 네트워크 로고 띠 (2026-12-18 2차)**: `index.html` **히어로(`section.hero`) 바로 아래** `.trust-marquee`(`<!-- HERO-PARTNER-BAND START -->`) — 첫 화면에서 스크롤 살짝만 내리면 바로 보입니다. `/centers`의 앤텔레콤 방문지점·협력센터 **75곳 전체** × 2벌이 **로고 카드**(원형 모노그램 아바타 `.tm-logo` — 영문 지점명 첫 글자·권역 8색 `tm-r1`~`tm-r8` + **영문 지점명** + `Seoul · Partner Center · 가산역BP` 한영 병기 서브라벨)로 450초에 한 바퀴 흐릅니다(약 48px/s · 트랙 폭 21,758px). **영문 헤더** = `● NATIONWIDE PARTNER NETWORK` + `75 n-telecom Partner Centers Live Network` + `전국 75개 방문지점 실시간 연결` + `View all 75 centers →`. 맨 앞 `75` 선두 카드. hover/focus 정지, **`prefers-reduced-motion: reduce`에서도 계속 흐름**(`75C-MARQUEE` 블록 `!important`). 생성기 `saebom/build-hero-partner-band-2026-12-18.py`(이전 `build-75centers-marquee-2026-12-18.py` 대체).
- **PC 문자 예약 안내 팝업 (2026-12-18 · 한영 병기)**: `script.js` 끝 `SMS-PC-MODAL` 블록이 document 위임 리스너로 모든 `sms:` 링크를 처리합니다. **`script.js`가 홈에만 있던 것을 20개 페이지 전부로 확장**(언어 전환은 `.lang-btn` + i18n 사전이 있는 페이지에서만 실행하도록 `init()` 가드). 모바일/태블릿(Android·iOS UA 또는 터치 + ≤1024px)은 기존처럼 문자 앱이 바로 열리고, **데스크톱 PC**는 `sms:` 이동을 막고 팝업(받는 번호 `010-7703-4456` · `body=` 디코딩 미리보기 · `📋 문자 내용 복사 · Copy` → `✅ 복사됐어요! · Copied!` · `💬 카톡으로 바로 보내기 · KakaoTalk` `https://pf.kakao.com/_ZgTDX/chat` 새 창 · `×`/ESC/배경 클릭 닫기 · 모든 문구 한/영 병기)을 띄웁니다. 검증 `saebom/verify-sms-pc-modal-2026-12-18.py`.
- **약관 3종** `/terms` `/privacy` `/refund` (한/영 병기, 앤텔레콤 약관 근거, 사업자등록번호 미기재 — 요청 시 서면 안내)
- **푸터 정비**: `footer-meta`(방문센터·요금제·상담·운영) + `footer-legal`(약관 3링크) + `footer-company`(사업자번호·주소는 요청 시 서면 안내) — 전 페이지
- **네이버·구글 검증 메타**를 19페이지 전부로 확장

## 검증 결과 (2026-12-18)
- `saebom/hellousim-verify-2026-12-18.py` **772항목 전부 통과** — 19페이지 × 1280/390 콘솔·페이지 에러 0, 가로 넘침 0, 이미지 로드 100%, 1280 상단 메뉴 한 줄·CTA 안 겹침, 390 햄버거 열림·Escape·배경 클릭, index 10개 언어 × 125키 전부 일치 + 1280 메뉴 한 줄(ru 1200/1440/1920 포함), `/centers` 75곳·탭 8개 수·검색·빈 결과·초기화·예약문자 본문, `/plans` 트랙·기간 탭 전환·확인 가격·후기 섹션 언어 전환, 마퀴 2벌·10항목·reduced-motion 정지, `tel:` 0, 사업자등록번호 패턴 0, 내부 링크·앵커 0, JSON-LD 파싱, sitemap 19·`_redirects` Cloudflare Pages 301 37규칙(200 리라이트 0)·기존 Netlify 도메인 잔존 0
  - 실행: `LD_LIBRARY_PATH=/workspace/.tmp/libroot/usr/lib/x86_64-linux-gnu FONTCONFIG_FILE=/workspace/.tmp/fonts.conf python3 hellousim-verify-2026-12-18.py`
- 기존 회귀: `verify-site.py`(10개 언어×1280/390) · `verify-regions.py`(8페이지) · `verify-blog.py`(3페이지) · `verify-errors.py` · `verify-guide-partner.py` 모두 통과 (sitemap 19·redirects 36 기대값만 갱신)
- 스크린샷: `saebom/site-screenshots-hellousim-2026-12-18/`

## 검증 결과 (2026-12-17)
## /blog 운영 규칙
- 글은 **한국어 문단 + English 문단**을 나란히 적는다(거점 페이지와 같은 방식, `data-i18n` 미사용).
- 새 글 1편 = `build-blog.py`의 `ART_*`/본문 HTML 추가 → 재실행 → `blog.html` 목록·`sitemap.xml`·`_redirects`·`blog-pages.json`이 함께 갱신된다.
- 사실 기준은 2026-12-17 확인값 그대로: 유심 약 8,800원 · 요금제 12,100/17,000/39,600원 · 첫 결제 약 20,900/25,800/48,400원 · 여권은 매장 방문 · ARC+본인증은 온라인 · 여권 회선 90일 규정 · 접수 매일 08:00~21:50.
- 공항 판매처 가격·운영시간처럼 확인하지 못한 값은 쓰지 않는다("판매처마다 다르니 확인" 수준으로만).
- 전화(`tel:`) 없음 — 카톡 · 문자(`sms:`) · 온라인 개통 3축.

## 3대 무기 — 한 달 먼저 써보기 · 친구 추천 5,000원 · 후기 인증 첫 충전 10% (2026-12-18 · **2026-12-31 종료 → 2027 신년 K망 후불 +10GB 카드로 교체**)

- **① 12,100원 한 달 먼저 써보기 → 다음 달 39,600원 무제한**: `index.html`(10개국어 `data-i18n` 키 `w1Tag` `w1Title` `w1Desc` `w1Note` `w1Cta`)·`plans.html`(한/영 병기 `.bi-en`)의 `#benefits` 첫 카드(`#try-first`). 30일 기본(12,100원·300MB·통화 50분·문자 30건) → 다음 달 충전 때 39,600원 무제한(10.3GB+3Mbps·통화·문자 무제한). 올리는 변경만 월 1회, LG망은 30일을 다 채워 잔액 0에서, 약정·위약금 0원.
- **② 친구 추천 둘 다 5,000원 (3개월 유지 기준)**: `#benefits` 둘째 카드(`#refer-friend`) — `w2Tag` `w2Title` `w2Desc` `w2Note` `w2Cta`. 친구가 개통 문의 때 카톡·문자에 소개인 이름·번호를 남기고 친구 회선이 3개월 이상 정상 유지되면 각각 5,000원(상품권 또는 다음 충전 대납). 고객 추천 혜택이며 창업·제휴(딜러) 수수료와 별개.
- **[종료 2026-12-31] ③ 후기 인증 + 30일 이상 개통 시 첫 충전금 10% 지원 (첫 충전 1회 한정 · 1인 1회)**: `#review`(홈·`/plans`) — 🎉 오픈 기념 연말 한정 이벤트(2026-12-31까지). `rvEvent` 키를 새로 넣어 10개국어로 `translations.json` 125→**139키** × 10개 언어, `i18n.js` 재생성(`build-i18n.py` 규칙). `/plans`의 `#review`도 같은 10개국어 키.
- 스타일: `styles.css` 끝 `/* WEAPONS-2026-12-18 START */ ~ END`. 생성기 `saebom/build-weapons-2026-12-18.py`(재실행 안전, 마커 `WEAPONS:BENEFITS`·`WEAPONS:PARTNER-NOTE`), 검증 `saebom/verify-weapons-2026-12-18.py`.


## 방문센터 75곳 개별 페이지 `/centers/{slug}/` (한영 병기) · 여권 90일 가이드 · `/plans` 필터 (2026-12-18)

- **`/centers/{slug}/index.html` 75장(한영 병기)**: 센터명 + 영문명(`ct-en`에서 그대로), 정직 안내("헬로유심이 전국 앤텔레콤 대리점(BP) 방문 예약을 무료로 연결해 드려요 · HelloUSIM connects your visit booking…"), 문자 10초 예약(`sms:01077034456`, `[HelloUSIM Center Booking]` 본문에 센터명 프리필 + PC 모달) · 카톡 1:1 예약, 예약 3단계, 준비물(여권/ARC 원본·휴대폰·유심 8,800원·예약 코드), 접수 시간(신규 08:00~21:50 · 번호이동 월~토 10:00~19:50), FAQ 4, 같은 권역 다른 센터 3~5곳, 전체 목록 링크. `centers.html` 카드에 `a.ct-link`·`a.ct-more`·카드 클릭 이동 스크립트. `styles.css` 끝 `/* CENTER-DETAIL-2026-12-18 START */ ~ END`.
- **`/guide/passport-90days/` 신설(한영 병기)**: 여권 개통 90일 규정(2025-12-01 시행 기준 · 개통일부터 90일 · 일괄 해지 · 번호 재사용 불가) → 결론부터 3줄 → 누가 해당되나(여권 vs ARC) → **ARC 발급 후 명의·정보 변경 4단계** → **비자별 예외 안내**(B-1/B-2/C-3, D-2/D-4, E-9/H-2, F-2/F-4/F-5/F-6, A-1·A-2·A-3 예외) → 180일 1회선 제한 → FAQ 5 → 관련 가이드. 최종 수정일 2026-12-18, Breadcrumb/WebPage/FAQPage JSON-LD. `guide.css` 끝 `/* GUIDE-90DAYS-2026-12-18 START */ ~ END`. `blog.html` 가이드 목록 카드, `sitemap.xml` `/guide/passport-90days/`, `_redirects` 슬래시 정리, `/plans` 90일 FAQ에서 링크.
- **`/plans` 필터**: `All / Short-term Passport (3~90 days) / Long-term ARC (30 days+)` 버튼 3개(`[data-plan-filter]`) — All = 두 트랙 30일 패널(카드 6장), Passport = 여권 트랙(3·7·30·90일 탭), ARC = ARC 트랙(30일 요금제·장기·무제한 탭). 카드 7장에 `data-plan-profile`, 기존 `.pl-switch-btn`과 동기화, 카운트 문구(`#plFilterCount`), 520px 이하 뱃지 줄바꿈 보정. `styles.css` 끝 `/* PLANS-FILTER-2026-12-18 START */ ~ END`, `plans.html` 끝 `PLANS-FILTER-JS 2026-12-18`.
- 생성기 `saebom/build-centers-guide-2026-12-18.py`(센터 75장·3사이트) · `saebom/build-hellousim-90days-filter-2026-12-18.py`(가이드·필터) · 검증 `saebom/verify-centers-guide-2026-12-18.py`.

## 홈 럭셔리 리디자인 라이브 배포 + OG 교체 (2026-12-23)

- **`index.html` 전면 교체(홈만)** — `saebom/hellousim-luxury-preview/` 합격 시안을 `hello-usim.pages.dev` 라이브에 반영. 하위 페이지(`/plans` `/centers` `/guide/*` `/blog` `/paju` `/terms` `/privacy` `/refund` `/partner`, 거점 7 · 센터 75)는 손대지 않았다(기존 루트 `styles.css` · `i18n.js` · `script.js` 그대로). 홈 신규 자산은 전부 `assets/` 아래에 새 이름으로 들어간다: `assets/styles.css` · `assets/app.js` · `assets/i18n.js` · `assets/hero-seoul.jpg` · `assets/hero-seoul-mobile.jpg` · `assets/hero-seoul-loop-web.mp4` · `assets/card-airport.jpg` · `assets/card-student.jpg` · `assets/hellousim-logo-160.png`(시안 160px 로고, 충돌 없는 새 이름) · `assets/og-hellousim-20261223.jpg`.
- **보존한 메타·스크립트**: `naver-site-verification` 2개 · `google-site-verification` 2개 · `canonical` · `og:url/type/title/description` · `robots: index, follow` · `FAQPage` JSON-LD(5문) · `favicon` · `apple-touch-icon` · `/channelio.css` + 채널톡 커스텀 런처·플러그인 부트(스크립트의 하단 바 높이 계산에 신규 `.mbar` 추가) · 기존 원본 백업 `saebom/hellousim-luxury-preview/backup-live-index-2026-12-23.html`.
- **OG 썸네일 교체**: `assets/og-hellousim-20261223.jpg` **1200×630**(`hero-seoul.jpg` 커버 크롭 + 다크 그라데이션 + Inter Tight) — 문구 `HelloUSIM` / `Your Korean Phone Number, in 10 Minutes.` / `Passport & ARC · Daily 08:00–21:50 · 75 Pickup Points`, 모든 텍스트 중앙 안전 영역(좌우 126px · 상 145px · 하 175px 여백) 안. `og:image` · `og:image:width/height/type` · `og:image:alt` · `twitter:card=summary_large_image` · `twitter:image` 연결(파일명이 달라 카톡 캐시 즉시 갱신). 생성기 `saebom/hellousim-luxury-preview/tools/build_og.py`.
- **[종료 2026-12-31] 연말 프로모션 1줄 바 `#pbar`**: `~12/31` 골드 배지 + 라이브에 있던 정확한 문구(`Free-support L-network Prepaid eSIM + Starbucks Coupon (30,000 KRW+)` / KO `[~12/31 마감] L망 선불 eSIM 비용 지원 + 3만 원↑ 스타벅스 쿠폰`, 모바일 단축형은 라이브 `ann-short` 문구) → 카카오톡 1:1 연결, `×` 오늘 하루 닫기(쿠키), **2026-12-31 23:59:59 KST 자동 종료**(JS), 높이를 실측해 `--pbar-h`로 헤더·히어로·스티키 오프셋에 반영.
- **온라인 개통 판매점 엠블럼**(2026-12-22 라이브 요소)을 시안 톤의 컴팩트 글래스 칩으로 히어로 상단·푸터에 유지.
- **내부 링크는 상대 경로 홈 기준**으로 정리(`/plans` `/centers` `/paju` `/guide/self-open` `/guide/passport-90days/` `/guide/errors/` `/blog` `/terms` `/privacy` `/refund` `/partner`) — 외부 링크(카톡 · `sms:01077034456` · `https://www.n-telecom.co.kr/saebom` · 네이버 블로그)만 새 창. `tel:` 0건, 금지어 0건.
- 검증 스크립트 `saebom/hellousim-luxury-preview/tools/qa_check.py`(로컬/라이브 공용) · 라이브 스크린샷 `saebom/hellousim-luxury-preview/live-desktop-hero.png` · `live-desktop-diag.png` · `live-mobile-hero.png`.

## /blog 웹 전용 2호 글 — 인천공항 유심 당일구매 (2026-12-18)

- **`blog/incheon-airport-sim-same-day.html`** (clean URL `/blog/incheon-airport-sim-same-day`, canonical·og·JSON-LD `Article`+`FAQPage`+`BreadcrumbList`, 한영 병기): 제목 「인천공항 유심 당일구매 — 3가지 방법과 체류 기간별 선택 · Incheon Airport SIM on arrival day: three routes compared」. 네이버 2호 글(인천공항유심당일구매)과 같은 주제지만 **제목·lead 요약·FAQ 6개를 다르게 쓴 별도 원고**입니다.
  - 1장 세 가지 방법 한눈에(공항 부스 / 편의점 유심+온라인 / 시내 75개 센터·파주 금촌 비교표 + "헬로유심은 인천공항 안에 부스가 없습니다" 정직 고지) · 2장 공항 부스 4체크 · 3장 편의점 유심 구매처 표(KT 바로유심·모두의 원칩 약 8,800원) + 온라인 4단계 + 여권 온라인 불가 경고 · 4장 75개 센터 권역표(서울 15·경기·인천 18·부산·울산·경남 13·기타 29 → 75) · 5장 첫 결제 표(20,900 / 25,800 / 48,400) + 연말 이벤트 · 6장 FAQ 6 · 7장 출국 전 체크리스트·상담(카톡·문자·온라인 개통 버튼).
  - `blog.html` 글 카드 3번째 + `ItemList` position 5 추가, `sitemap.xml` 96→97 URL(`<!-- BLOG-INCHEON-AIRPORT-2026-12-18 START/END -->`), `_redirects` `/blog/incheon-airport-sim-same-day.html`·`/` → 301 2줄 추가. 갱신 스크립트 `saebom/hellousim-post-02/build_web_article.py`(재실행 안전).

## 2027-01-02 — 4대 강화: /esim · /faq 신설 · 익명 실제 개통 기록 · AI 직답 비교 · llms.txt 최신화

- **`esim.html` (`/esim`) 신설** — 한/영 병기. L망(LG U+) 선불만 · K망(KT) eSIM 미지원 · 발급비 2,750원 · 만 19세 이상 내국인 본인 명의만(미성년자·법인·외국인·타인 명의 불가) · 외국인은 실물 유심(약 8,800원) · `*#06#` EID 확인법 · 지원 기종 · 실물 유심 vs eSIM 비교표 · FAQ 7문 + `FAQPage` JSON-LD(7문) · Breadcrumb/WebPage. 2026-12-31 종료된 연말 eSIM 비용 지원 이벤트 안내 → 현재 발급비 2,750원으로 정정. 생성기 `saebom/build-hellousim-esim-faq-2027-01-02.py`(FAQ 데이터에서 화면·JSON-LD 동시 생성).
- **`faq.html` (`/faq`) 신설** — 한/영 구어체 질문 **12문항**(여권만 개통, 90일 규정, 180일 1회선, ARC 없이 본인인증, 공항 vs 시내, eSIM, 첫 달 요금, 번호 유지·재충전, 운영시간, 75개 지점, 45일 자동해지, 신용조회·계좌) + 각 질문 아래 **숫자 포함 1문장 직답(한/영)** + 상세 + `FAQPage` JSON-LD(12문). 분류 4그룹(#docs #travel #cost #ops).
- **익명 실제 개통 기록**: `reviews.json`에 `type: "record"` 1건 추가(2026-12-31 · 일본 국적 · 부산우정BP · LG U+ 선불 17,000원 · 당일 방문개통, 실명·전화번호·ARC 만료일·귀속 코드 없음). `lead-reviews.js`가 `record` 유형을 `실제 개통 기록(익명) · Actual activation record (anonymous)` 배지로 렌더링(실제 후기로 세지 않아 ‘첫 후기 안내’ 카드는 유지). 홈 `#real-reviews` 섹션에 `lead-reviews.css`·`lead-reviews.js`·`data-lr-reviews`로 연결.
- **AI 검색 직답 비교(AEO)**: 홈 `#direct-answers` 다크 밴드(EN+KO 5문 — passport only, ARC registration, airport vs city, 180일 1회선, eSIM) · `/plans` `#direct-answers`(공항 부스 vs 시내 선불 표 + 직답 4문). 스타일 `assets/styles.css` 끝 `/* AEO-2027-01-02 START */` · `styles.css` 끝 `/* ESIM-FAQ-2027-01-02 START */`.
- **헤더·모바일메뉴·푸터**: 전 124페이지에 `/esim`·`/faq` 링크 추가(표준 7메뉴 → 9메뉴: 방문센터·요금제·eSIM·FAQ·준비물·오류해결·지역·블로그·파트너; 지역·블로그 페이지는 로컬 `#faq` 앵커를 두고 그 앞에 `eSIM`·`FAQ 전체` 추가). 1200/1440px 모두 한 줄 유지. 홈 헤더 FAQ는 `#faq` → `/faq`로 변경, FAQ 섹션에 ‘FAQ 12문항 직답’ 링크.
- **`llms.txt`**: 운영 스튜디오 `SENVA (https://senva.pages.dev/)` 추가 · `/esim` `/faq` 링크 · eSIM 사실 문단 · 기준일 `2027-01-02` 통일. `e-Arrival Card: online filing is paused until Jan 6, 2027` 문구는 유지.
- **`sitemap.xml`**: `/esim`·`/faq` 추가 + `/`·`/plans` lastmod `2027-01-02` → **124 URL**. `_redirects`: `/esim.html`·`/esim/`→`/esim`, `/faq.html`·`/faq/`→`/faq` 301 4줄.
- 검증 스크립트 `saebom/hellousim-verify-esim-faq-2027-01-02.py` · 결과 `saebom/hellousim-esim-faq-2027-01-02/verify-report.json` · 스크린샷 `saebom/hellousim-esim-faq-2027-01-02/live/`.
