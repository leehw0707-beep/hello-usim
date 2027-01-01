/* ══════════════════════════════════════════════════════════════
   HelloUSIM · Luxury Redesign — interaction layer (2026-12-23 LIVE)
   · 홈(/) 전용 스크립트 (하위 페이지는 루트 script.js 사용)
   · 외부 요청 없음 · 입력값 저장 없음 · 전화 링크 없이 sms: 링크만 사용
   ══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var D = window.HU_I18N || { en: {} };
  /* 2027-01-01 유입 꼬리표 — /inflow-tag.js (window.InflowTag) 가 문자·복사 본문 첫 줄에
     [HelloUSIM · 언어 · 페이지] 를 붙인다. 스크립트가 없으면 원문 그대로 통과. */
  function inflowTag(text) { return window.InflowTag ? window.InflowTag.apply(text) : text; }
  var ONLINE_URL = 'https://www.n-telecom.co.kr/saebom';
  var KAKAO_URL = 'https://pf.kakao.com/_ZgTDX/chat';
  var SMS_BASE = 'sms:01077034456?body=';
  var SIM_WON = 8800;
  var prefersReduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  var LANG_META = { en: 'en', ko: 'ko', zh: 'zh-CN', vi: 'vi', th: 'th', uz: 'uz', ne: 'ne', id: 'id', km: 'km', ru: 'ru', ja: 'ja' };

  var PLANS = {
    '12100': { won: 12100, nameKey: 'plan3Name', short: '12,100 KRW Basic (300MB · 50 min calls · 30 texts)' },
    '39600': { won: 39600, nameKey: 'plan1Name', short: '39,600 KRW Unlimited (10.3GB + 3Mbps · unlimited calls & texts)' },
    '46400': { won: 46400, nameKey: 'plan4Name', short: '46,400 KRW 5G 464 (20GB+ · 5G phone required)' }
  };

  var SITS = {
    'arc-verify': {
      badge: 'resBadgeArcVerify', title: 'resTitleArcVerify', desc: 'resDArcVerify',
      env: 'ARC + Korean bank account / identity verification', short: 'Online self-activation possible'
    },
    'arc-only': {
      badge: 'resBadgeArcOnly', title: 'resTitleArcOnly', desc: 'resDArcOnly',
      env: 'ARC only (no Korean verification yet)', short: 'Visit a partner center with your ARC'
    },
    'passport': {
      badge: 'resBadgePass', title: 'resTitlePass', desc: 'resDPass',
      env: 'Passport only (just arrived, no ARC)', short: 'Visit with your original passport · 90-day rule'
    }
  };

  var state = { sit: null, plan: '39600', sim: 'need' };
  var lang = 'en';

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function t(key) {
    var L = D[lang] || {};
    if (L[key] !== undefined && L[key] !== null) return L[key];
    if (D.en && D.en[key] !== undefined && D.en[key] !== null) return D.en[key];
    return key;
  }
  function fmt(n) { return String(Math.round(Number(n) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }

  /* ───────────── Header, mobile menu, mobile bar ───────────── */
  var hdr = $('#hdr');
  var mnav = $('#mnav');
  var burger = $('#burger');
  var mbar = $('#mbar');
  var heroEl = $('#hero');

  function onScroll() {
    var y = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
    if (hdr) hdr.classList.toggle('is-solid', y > 24);
    if (mbar) {
      var threshold = heroEl ? Math.max(320, heroEl.offsetHeight * 0.78) : 480;
      mbar.classList.toggle('is-on', y > threshold);
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);

  function setMenu(open) {
    if (!mnav || !burger) return;
    mnav.hidden = !open;
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.classList.toggle('menu-open', open);
  }
  if (burger && mnav) {
    burger.addEventListener('click', function () { setMenu(mnav.hidden); });
    mnav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  }

  /* ───────────── Language dropdown ───────────── */
  var langBtn = $('#langBtn');
  var langMenu = $('#langMenu');
  var langWrap = $('#langWrap');

  function setLangMenu(open) {
    if (!langMenu || !langBtn) return;
    langMenu.hidden = !open;
    langBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  if (langBtn && langMenu) {
    langBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      setLangMenu(langMenu.hidden);
    });
    langMenu.addEventListener('click', function (e) {
      var b = e.target.closest('.lang-item');
      if (!b) return;
      applyLang(b.getAttribute('data-lang'), true);
      setLangMenu(false);
      langBtn.focus();
    });
    document.addEventListener('click', function (e) {
      if (langMenu.hidden) return;
      if (langWrap && !langWrap.contains(e.target)) setLangMenu(false);
    });
  }
  var mLangs = $('#mLangs');
  if (mLangs) {
    mLangs.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-lang]');
      if (!b) return;
      applyLang(b.getAttribute('data-lang'), true);
      setMenu(false);
    });
  }

  function applyLang(code, persist) {
    if (!D[code]) code = 'en';
    lang = code;
    var html = document.documentElement;
    html.lang = LANG_META[code] || code;
    html.setAttribute('data-lang', code);

    if (t('metaTitle') && t('metaTitle') !== 'metaTitle') document.title = t('metaTitle');
    var metaDesc = document.getElementById('metaDesc');
    if (metaDesc && t('metaDesc') && t('metaDesc') !== 'metaDesc') metaDesc.setAttribute('content', t('metaDesc'));

    $$('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });

    $$('.lang-item').forEach(function (b) {
      b.setAttribute('aria-selected', b.getAttribute('data-lang') === code ? 'true' : 'false');
    });
    var cur = $('.lang-item[data-lang="' + code + '"]');
    if (cur && $('#langCode')) $('#langCode').textContent = cur.getAttribute('data-code');
    $$('#mLangs button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === code ? 'true' : 'false');
    });

    if (state.sit) renderDiag();
    if (persist) { try { localStorage.setItem('hu_lang', code); } catch (e) {} }
  }

  /* ───────────── Hero cinematic video (landscape only) ───────────── */
  var video = $('#heroVideo');
  if (video && window.matchMedia && window.matchMedia('(max-aspect-ratio: 1/1)').matches) {
    video.remove();
    video = null;
  }
  if (video) {
    var markReady = function () { video.classList.add('is-ready'); };
    if (video.readyState >= 2) markReady();
    video.addEventListener('loadeddata', markReady);
    video.addEventListener('canplay', markReady);
    video.addEventListener('playing', markReady);
    video.addEventListener('error', function () { if (video.readyState === 0) video.remove(); });
    var tryPlay = function () {
      try { var p = video.play(); if (p && p.catch) p.catch(function () {}); } catch (e) {}
    };
    tryPlay();
    document.addEventListener('visibilitychange', function () { if (!document.hidden) tryPlay(); });
    if ('IntersectionObserver' in window && heroEl) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) tryPlay();
          else { try { video.pause(); } catch (e) {} }
        });
      }, { threshold: 0.02 }).observe(heroEl);
    }
  }

  /* ───────────── Story: 3-step scroll stage ───────────── */
  var story = $('.story');
  if (story) {
    var steps = $$('.step', story);
    var hudNum = $('[data-hud-num]', story);
    var bars = $$('.hud-bars i', story);

    var setActive = function (n) {
      story.setAttribute('data-active', String(n));
      steps.forEach(function (s) {
        s.classList.toggle('is-active', s.getAttribute('data-step') === String(n));
      });
      if (hudNum) hudNum.textContent = ('0' + n).slice(-2);
      bars.forEach(function (bar, i) { bar.classList.toggle('on', i < n); });
    };
    setActive(1);

    if ('IntersectionObserver' in window) {
      var stepIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            var n = parseInt(en.target.getAttribute('data-step'), 10) || 1;
            setActive(n);
          }
        });
      }, { rootMargin: '-45% 0px -45% 0px', threshold: 0 });
      steps.forEach(function (s) { stepIO.observe(s); });
    }
  }

  /* ───────────── Reveal on scroll ───────────── */
  var reveals = $$('[data-reveal]');
  if ('IntersectionObserver' in window && !prefersReduced) {
    var revIO = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('is-in');
          obs.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    reveals.forEach(function (el, i) {
      el.style.setProperty('--d', (i % 3) * 0.08 + 's');
      revIO.observe(el);
    });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ───────────── Count-up numbers ───────────── */
  var counters = $$('.count[data-count]');
  function animateCount(el) {
    var target = parseInt(el.getAttribute('data-count'), 10) || 0;
    if (prefersReduced) { el.textContent = String(target); return; }
    var dur = 950, t0 = null;
    function frame(ts) {
      if (!t0) t0 = ts;
      var k = Math.min(1, (ts - t0) / dur);
      var e = 1 - Math.pow(1 - k, 3);
      el.textContent = String(Math.round(target * e));
      if (k < 1) requestAnimationFrame(frame);
      else el.textContent = String(target);
    }
    requestAnimationFrame(frame);
  }
  if ('IntersectionObserver' in window && counters.length) {
    var cntIO = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { animateCount(en.target); obs.unobserve(en.target); }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { cntIO.observe(el); });
  }

  /* ───────────── 10-second check ───────────── */
  var diag = $('[data-diag]');
  var resEmpty = $('[data-res-empty]');
  var resBody = $('[data-res-body]');

  function buildSummary() {
    var sit = SITS[state.sit];
    var plan = PLANS[state.plan];
    var simWon = state.sim === 'need' ? SIM_WON : 0;
    var total = plan.won + simWon;
    return inflowTag([
      '[HelloUSIM 10-SECOND CHECK]',
      'Document: ' + sit.env,
      'Plan: ' + plan.short,
      'SIM: ' + (state.sim === 'need' ? 'not yet — +8,800 KRW' : 'already have — 0 KRW'),
      'Estimated first payment: ' + fmt(total) + ' KRW (' + fmt(plan.won) + ' plan + ' + fmt(simWon) + ' SIM)',
      'Result: ' + sit.short,
      'Note: ' + (state.plan === '46400' ? '5G 464 requires a 5G phone. ' : '') + (state.sim === 'need' ? 'SIM about 8,800 KRW (KT 바로유심 / 모두의 원칩).' : 'Use your own SIM — check it matches your network.'),
      '→ Please confirm eligibility and the exact amount.'
    ].join('\n'));
  }

  function renderDiag() {
    if (!diag) return;
    $$('[data-sit]', diag).forEach(function (b) { b.setAttribute('aria-pressed', state.sit === b.getAttribute('data-sit') ? 'true' : 'false'); });
    $$('[data-plan]', diag).forEach(function (b) { b.setAttribute('aria-pressed', state.plan === b.getAttribute('data-plan') ? 'true' : 'false'); });
    $$('[data-sim]', diag).forEach(function (b) { b.setAttribute('aria-pressed', state.sim === b.getAttribute('data-sim') ? 'true' : 'false'); });

    if (!state.sit || !SITS[state.sit] || !PLANS[state.plan]) {
      if (resEmpty) resEmpty.hidden = false;
      if (resBody) resBody.hidden = true;
      return;
    }
    if (resEmpty) resEmpty.hidden = true;
    if (resBody) resBody.hidden = false;

    var sit = SITS[state.sit];
    var plan = PLANS[state.plan];
    var simWon = state.sim === 'need' ? SIM_WON : 0;
    var total = plan.won + simWon;

    $('[data-res-badge]').textContent = t(sit.badge);
    $('[data-res-title]').textContent = t(sit.title);
    $('[data-res-d]').textContent = t(sit.desc);
    $('[data-res-total]').textContent = fmt(total);

    var plain = fmt(plan.won);
    var breakTxt = state.sim === 'need'
      ? t('resBreak').replace('{plan}', plain).replace('{sim}', fmt(SIM_WON))
      : t('resBreakHave').replace('{plan}', plain);
    $('[data-res-break]').textContent = breakTxt;

    var notes = [];
    if (state.plan === '46400') notes.push(t('resNote5g'));
    notes.push(state.sim === 'need' ? t('resNoteSimNeed') : t('resNoteSimHave'));
    $('[data-res-note]').textContent = notes.join(' ');

    var main = $('[data-res-main]');
    var mainLabel = $('[data-res-main-label]');
    var kakaoBtn = $('[data-res-kakao]');
    if (state.sit === 'arc-verify') {
      main.href = ONLINE_URL;
      mainLabel.textContent = t('ctaOpen');
      main.classList.remove('is-kakao');
      if (kakaoBtn) kakaoBtn.hidden = false;
    } else {
      main.href = KAKAO_URL;
      mainLabel.textContent = t('ctaKakao1');
      main.classList.add('is-kakao');
      if (kakaoBtn) kakaoBtn.hidden = true;
    }

    var smsLink = $('[data-res-sms]');
    if (smsLink) smsLink.href = SMS_BASE + encodeURIComponent(buildSummary());

    var statusEl = $('[data-res-status]');
    if (statusEl) statusEl.textContent = '';
  }

  if (diag) {
    $$('[data-sit]', diag).forEach(function (b) {
      b.addEventListener('click', function () {
        state.sit = b.getAttribute('data-sit');
        renderDiag();
        if (window.matchMedia('(max-width: 960px)').matches) {
          var res = $('.diag-res');
          if (res) setTimeout(function () { res.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' }); }, 90);
        }
      });
    });
    $$('[data-plan]', diag).forEach(function (b) {
      b.addEventListener('click', function () { state.plan = b.getAttribute('data-plan'); renderDiag(); });
    });
    $$('[data-sim]', diag).forEach(function (b) {
      b.addEventListener('click', function () { state.sim = b.getAttribute('data-sim'); renderDiag(); });
    });
  }

  // Plan cards → preselect the plan in the check and jump to #check
  $$('[data-plan-choose]').forEach(function (a) {
    a.addEventListener('click', function () {
      state.plan = a.getAttribute('data-plan-choose');
      renderDiag();
    });
  });

  /* Copy result */
  var copyBtn = $('[data-res-copy-btn]');
  var copyTimer = null;
  function showCopyStatus(msg) {
    var el = $('[data-res-status]');
    if (!el) return;
    el.textContent = msg;
    clearTimeout(copyTimer);
    copyTimer = setTimeout(function () { el.textContent = ''; }, 4500);
  }
  function fallbackCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (e) { return false; }
  }
  function copyText(text, cb) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        function () { cb(true); },
        function () { cb(fallbackCopy(text)); }
      );
    } else {
      cb(fallbackCopy(text));
    }
  }
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      if (!state.sit || !SITS[state.sit]) return;
      copyText(buildSummary(), function (ok) {
        showCopyStatus(ok ? t('resCopied') : t('resCopiedFail'));
      });
    });
  }

  /* ───────────── FAQ accordion ───────────── */
  var faqItems = $$('.faq-list details');
  faqItems.forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (d.open) {
        faqItems.forEach(function (o) { if (o !== d) o.open = false; });
      }
    });
  });

  /* ───────────── Boot ───────────── */
  var saved = null;
  try { saved = localStorage.getItem('hu_lang'); } catch (e) {}
  applyLang(saved && D[saved] ? saved : 'en', false);
  renderDiag();
  onScroll();

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (langMenu && !langMenu.hidden) { setLangMenu(false); if (langBtn) langBtn.focus(); }
    if (mnav && !mnav.hidden) { setMenu(false); if (burger) burger.focus(); }
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 1080) {
      if (mnav && !mnav.hidden) setMenu(false);
      if (langMenu && !langMenu.hidden) setLangMenu(false);
    }
  });
})();

/* ===== QA-FIX 2026-12-24 START: 모바일·인앱 브라우저 n-telecom 새 탭(_blank) 차단 방지 ===== */
(function () {
  'use strict';
  var UA_RE = /Mobi|Android|iPhone|iPad|KAKAOTALK|NAVER|Instagram|FBAN|FBAV|Line|WebView|wv/i;
  var LINK_SEL = 'a[href*="n-telecom.co.kr"]';

  function isMobileOrInApp() {
    if (UA_RE.test(navigator.userAgent || '')) return true;
    return (window.innerWidth || document.documentElement.clientWidth || 0) <= 900;
  }

  function toSelf(a) {
    var t = (a.getAttribute('target') || '').toLowerCase();
    if (t && t !== '_self') a.setAttribute('target', '_self');
  }

  function patchAll() {
    if (!isMobileOrInApp()) return;
    var links = document.querySelectorAll(LINK_SEL);
    for (var i = 0; i < links.length; i++) toSelf(links[i]);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', patchAll);
  } else {
    patchAll();
  }
  window.addEventListener('load', patchAll);
  window.addEventListener('resize', patchAll);
  window.addEventListener('orientationchange', patchAll);

  /* 동적인 href/target 변경(퀴즈 결과 CTA 등)까지 클릭 시점 캡처 단계에서 _self로 보정 */
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (typeof e.button === 'number' && e.button !== 0) return;
    if (!isMobileOrInApp()) return;
    var t = e.target;
    var a = t && t.closest ? t.closest('a[href]') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (href.indexOf('n-telecom.co.kr') === -1) return;
    toSelf(a);
  }, true);
})();
/* ===== QA-FIX 2026-12-24 END ===== */
