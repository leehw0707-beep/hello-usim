# HelloUSIM (헬로유심) — 10개국어 정적 홈페이지 + 거점 지역 7곳 + 자체 /blog

외국인 전문 선불유심 브랜드 **헬로유심(HelloUSIM)** 전용 사이트입니다. 순수 정적 HTML/CSS/JS이며 Netlify에 폴더째 또는 zip 그대로 드래그앤드롭하면 바로 배포됩니다.

## 구성
- `index.html` — 메인 랜딩 (10개국어 스위처 바 · 히어로 · 서류 체크 · 요금제 · 지원/시간 · **지원 거점 지역 7곳** · FAQ · 고정 CTA)
- `paju.html` `geumchon.html` `unjeong.html` `ilsan.html` `goyang.html` `gimpo.html` `eunpyeong.html` — **거점 지역 랜딩 7장** (한국어·English 병기, 거점별 10초 서류 자가진단 · 동네별 안내 · FAQ · 인근 지역 링크)
- `blog.html` — **자체 가이드 블로그 `/blog`** (한국어·English 병기 글 목록 · 빠른 숫자 표(유심 8,800원·요금제 3종·첫 결제) · 거점 7곳 링크 · 카톡/문자/개통 CTA)
- `blog/korea-prepaid-usim-guide.html` — 글 1 「한국유심 개통 방법 — 외국인 여권·ARC 선불폰 10분 정리」 (여권 vs ARC 비교표 · 요금제 표 · 4단계 · FAQ 6 · 거점 7 링크)
- `blog/airport-vs-city-sim.html` — 글 2 「공항 유심 vs 시내 개통 — 처음 3일을 아끼는 선택」 (판단 기준 3가지 · 서류별 경로표 · 첫 결제 예시 · 90일 규정 · 상황별 표 · FAQ 4)
- `guide/self-open.html` — **`/guide/self-open`** 셀프개통 13단계 실제 화면(웹p 13장) · 상단 `Last updated 2026-12-18 · N-Telecom Official Guide` + **결론부터 ①②③** 박스
- `guide/errors/index.html` — **`/guide/errors`** 외국인 개통 오류 **15종**(여권 4 · ARC 4 · 안면인증 3 · 유심·단말 4) · 검색창 + 빠른 키워드 8 + 카테고리 탭(All/Passport/ARC/Face/USIM) · 카드마다 **증상 → 원인 → 해결 3줄** · 상단 결론부터 ①②③ · FAQ 5
- `sitemap.xml` — **14 URL**(`/` + 거점 7 + `/blog` + 글 2 + `/guide/self-open` + `/guide/errors` + `/dealers/sample`) · `robots.txt` — `https://hello-usim.netlify.app/` 기준
- `_redirects` — `/paju` `/paju/` … `/eunpyeong/` 7쌍 + `/blog` `/blog/` + 글 2편(각 2쌍) + `/guide/self-open` + `/guide/errors` + `/dealers/sample` = **13쌍 26줄**을 `*.html`로 200 리라이트 (Netlify pretty URL)
- `styles.css` — 디자인 (틸 `#0284C7` + 코랄 `#F97316`) + 거점 페이지용 블록(파일 끝 `Region landing pages`)
- `blog.css` — `/blog` 전용 스타일(글 카드 · 본문 타이포 · 표 가로 스크롤 · 목차 · 강조 박스). `styles.css`는 건드리지 않는다
- `script.js` — 언어 전환(전체 문구 교체, `html lang`, `<title>`, meta description), 서류 체크 인터랙션(**선택한 서류를 문자 본문에 자동 입력**)
- `i18n.js` — 10개국어 번역 사전 (원본: `../hellousim-build/translations.json`, `build-i18n.py`로만 생성)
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

## 연결된 공식 채널
- 네이버 블로그: https://blog.naver.com/hello-usim
- 카카오톡 1:1 상담: https://pf.kakao.com/_ZgTDX/chat (친구 추가: https://pf.kakao.com/_ZgTDX/friend)
- 문자(SMS): 010-7703-4456 (`sms:01077034456?body=[HelloUSIM SIM inquiry]...` — `tel:` 없음)
- 온라인 개통 페이지: https://www.n-telecom.co.kr/saebom

## 생성·검증 스크립트 (`../hellousim-build/`)
- `region-data.py` — 거점 7곳 문구 원본(한/영) · `build-region-pages.py` — 7장 HTML + `sitemap.xml` + `robots.txt` + `_redirects` 생성
- `build-blog.py` — `blog.html` + `blog/*.html` + `blog-pages.json`(URL·리다이렉트 목록) 생성, `sitemap.xml`·`_redirects`에 `/blog`를 더한다(기존 URL 보존)
- `build-i18n.py` — `translations.json` → `i18n.js` 재생성(키·언어 정합성 검사)
- `verify-site.py` — 메인 10개국어 × 데스크톱/모바일 전수 검증
- `verify-regions.py` — 8페이지 콘솔/링크/넘침/`tel:`/자가진단 3경로/sitemap·robots·_redirects 검증
- `verify-blog.py` — `/blog` 3장 콘솔/넘침/`tel:`/JSON-LD(Article·FAQPage)/목차 anchor/거점 링크/sitemap·_redirects 검증
- `verify-errors.py` — `/guide/errors` 15장 카드·탭 15/4/4/3/4·검색/칩/초기화/빈 결과·상단 3종 세트·메뉴(7개 링크)·sitemap·_redirects·JSON-LD + 6페이지 × 1280/390 브라우저 검증

## 배포 방법 (Netlify)
1. app.netlify.com → Sites → 바꿀 사이트(`hello-usim`) → **Deploys** 탭
2. `hellousim-site` 폴더 전체(또는 `hellousim-site.zip`)를 드래그앤드롭
3. 배포 후 `/paju` 등 pretty URL, 10개 언어 버튼, 카카오톡/문자 버튼 확인

## 검증 결과 (2026-12-17)
- `verify-site.py`: 10개 언어 × 데스크톱 1280px / 모바일 390px — 전체 문구 교체(109키), 콘솔·JS 오류 0, 가로 넘침 0, 깨진 이미지 0 → **ALL CHECKS PASSED**
- `verify-regions.py`: 8페이지 × 데스크톱/모바일 — 콘솔·페이지·로컬 요청 오류 0, 내부 링크(anchor 포함) 깨짐 0, 가로 넘침 0, `tel:` 0, 자가진단 3경로 판정 정상(42회), sitemap 11 URL·`_redirects` 20줄 정합성 → **ALL REGION CHECKS PASSED**
- `verify-blog.py`: `/blog` + 글 2편 × 데스크톱/모바일 — 콘솔·페이지·로컬 요청 오류 0, 가로 넘침 0, `tel:` 0, JSON-LD 파싱·Article/FAQPage/Breadcrumb 정상, 목차 anchor·거점 7 링크·목록↔글 이동 정상 → **ALL BLOG CHECKS PASSED**

## /blog 운영 규칙
- 글은 **한국어 문단 + English 문단**을 나란히 적는다(거점 페이지와 같은 방식, `data-i18n` 미사용).
- 새 글 1편 = `build-blog.py`의 `ART_*`/본문 HTML 추가 → 재실행 → `blog.html` 목록·`sitemap.xml`·`_redirects`·`blog-pages.json`이 함께 갱신된다.
- 사실 기준은 2026-12-17 확인값 그대로: 유심 약 8,800원 · 요금제 12,100/17,000/39,600원 · 첫 결제 약 20,900/25,800/48,400원 · 여권은 매장 방문 · ARC+본인증은 온라인 · 여권 회선 90일 규정 · 접수 매일 08:00~21:50.
- 공항 판매처 가격·운영시간처럼 확인하지 못한 값은 쓰지 않는다("판매처마다 다르니 확인" 수준으로만).
- 전화(`tel:`) 없음 — 카톡 · 문자(`sms:`) · 온라인 개통 3축.
