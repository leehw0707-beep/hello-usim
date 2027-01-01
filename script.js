/* HelloUSIM — language switcher + document checker */
/* 2027-01-01 유입 꼬리표 — /inflow-tag.js (window.InflowTag) 가 문자 본문 첫 줄에
   [HelloUSIM · 언어 · 페이지] 를 붙인다. 스크립트가 없으면 원문 그대로 통과. */
function inflowTag(text) { return window.InflowTag ? window.InflowTag.apply(text) : text; }
(function () {
  "use strict";

  var SUPPORTED = ["en", "zh", "vi", "th", "uz", "ne", "id", "km", "ru", "ko", "ja"];
  var HTML_LANG = { zh: "zh-CN" };
  var STORAGE_KEY = "hellousim-lang";
  var DEFAULT_LANG = "en";

  var I18N = window.I18N || {};

  function normalize(code) {
    if (!code) return null;
    var c = String(code).toLowerCase().split(/[-_]/)[0];
    if (c === "in") c = "id"; // legacy Indonesian code
    if (c === "iw") c = "he";
    return SUPPORTED.indexOf(c) !== -1 ? c : null;
  }

  function fromQuery() {
    try {
      var params = new URLSearchParams(window.location.search);
      return normalize(params.get("lang"));
    } catch (e) {
      return null;
    }
  }

  function fromStorage() {
    try {
      return normalize(window.localStorage.getItem(STORAGE_KEY));
    } catch (e) {
      return null;
    }
  }

  function fromBrowser() {
    var langs = [];
    if (navigator.languages && navigator.languages.length) langs = navigator.languages;
    else if (navigator.language) langs = [navigator.language];
    for (var i = 0; i < langs.length; i++) {
      var hit = normalize(langs[i]);
      if (hit) return hit;
    }
    return null;
  }

  var currentLang = null;

  function saveLang(code) {
    try {
      window.localStorage.setItem(STORAGE_KEY, code);
    } catch (e) { /* private mode or storage blocked — ignore */ }
  }

  function applyLang(code, opts) {
    opts = opts || {};
    var lang = normalize(code) || DEFAULT_LANG;
    var dict = I18N[lang] || I18N[DEFAULT_LANG] || {};
    currentLang = lang;

    document.documentElement.lang = HTML_LANG[lang] || lang;
    document.documentElement.setAttribute("data-lang", lang);

    if (dict.metaTitle) document.title = dict.metaTitle;
    var meta = document.getElementById("metaDesc");
    if (meta && dict.metaDesc) meta.setAttribute("content", dict.metaDesc);

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      if (dict[key] != null) nodes[i].textContent = dict[key];
    }

    var buttons = document.querySelectorAll(".lang-btn");
    for (var j = 0; j < buttons.length; j++) {
      var isActive = buttons[j].getAttribute("data-lang") === lang;
      buttons[j].setAttribute("aria-pressed", isActive ? "true" : "false");
      if (isActive && opts.scroll) {
        try {
          buttons[j].scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
        } catch (e) { /* older browsers */ }
      }
    }

    if (opts.save !== false) saveLang(lang);
  }

  // ---------- Document checker ----------
  var SMS_BODY = "[HelloUSIM SIM inquiry]\nName:\nCountry:\nARC or passport: %DOC%\nPlan / question:";

  // 선택한 서류를 문자 본문에 자동으로 넣어 준다 (ARC / passport).
  function updateSms(docLabel) {
    var body = inflowTag(SMS_BODY.replace("%DOC%", docLabel));
    var href = "sms:01077034456?body=" + encodeURIComponent(body);
    var links = document.querySelectorAll('a[href^="sms:"]');
    for (var i = 0; i < links.length; i++) links[i].setAttribute("href", href);
  }

  function setupChecker() {
    var optArc = document.getElementById("optArc");
    var optPass = document.getElementById("optPass");
    var placeholder = document.getElementById("resultPlaceholder");
    var panelArc = document.getElementById("resultArc");
    var panelPass = document.getElementById("resultPass");
    if (!optArc || !optPass || !panelArc || !panelPass) return;

    function select(which) {
      var arcOn = which === "arc";
      optArc.setAttribute("aria-pressed", arcOn ? "true" : "false");
      optPass.setAttribute("aria-pressed", arcOn ? "false" : "true");
      if (placeholder) placeholder.hidden = true;
      panelArc.hidden = !arcOn;
      panelPass.hidden = arcOn;
      var target = arcOn ? panelArc : panelPass;
      updateSms(arcOn ? "ARC" : "passport");
      try {
        target.scrollIntoView({ behavior: "smooth", block: "nearest" });
      } catch (e) { /* ignore */ }
    }

    optArc.addEventListener("click", function () { select("arc"); });
    optPass.addEventListener("click", function () { select("pass"); });
  }

  // ---------- Language bar ----------
  function setupLangBar() {
    var buttons = document.querySelectorAll(".lang-btn");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function () {
        applyLang(this.getAttribute("data-lang"), { scroll: true });
      });
    }
  }

  function init() {
    setupLangBar();
    setupChecker();

    // Priority: ?lang= query → saved choice → browser language → English
    // script.js 는 이제 모든 페이지에 로드되는 공통 스크립트라(PC 문자 팝업),
    // 언어 전환 UI(.lang-btn + i18n.js 사전)가 있는 페이지에서만 언어를 적용한다.
    if (document.querySelector('.lang-btn') && Object.keys(I18N).length) {
      var initial = fromQuery() || fromStorage() || fromBrowser() || DEFAULT_LANG;
      applyLang(initial, { save: false, scroll: false });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  // expose for tests / debugging
  window.HelloUSIM = {
    applyLang: applyLang,
    getLang: function () { return currentLang; },
    supported: SUPPORTED.slice()
  };
})();

/* ===== SMS-PC-MODAL START (2026-12-18) =====
   PC 문자 예약 안내 팝업 — sms: 링크가 데스크톱 PC에서 무반응이 되지 않도록
   - 모바일/태블릿(Android·iOS UA 또는 터치 + 좁은 화면): 기존처럼 sms: 링크로 문자 앱이 바로 열린다
   - 데스크톱 PC: sms: 이동을 막고, 클릭한 링크의 body= 를 디코딩한 미리보기 + 복사 + 카톡 팝업을 띄운다
   - document 위임 리스너라 자격진단 폼 등에서 동적으로 바뀐 href 도 클릭 시점 값 그대로 반영 */
(function () {
  'use strict';

  if (window.SmsModal) return; // 중복 로드 방지

  var KAKAO = 'https://pf.kakao.com/_ZgTDX/chat';
  var DEFAULT_TEL = '01077034456';
  var DEFAULT_BODY = '[HelloUSIM SIM inquiry]\nName:\nCountry:\nARC or passport:\nPlan / question:';

  var T = {
    eyebrow: '📱 문자 예약 · SMS booking (PC)',
    title: 'PC에서는 문자 앱이 바로 열리지 않아요<span class="sms-modal-en">On a PC the SMS app does not open automatically.</span>',
    sub: '아래 번호로 문자를 보내시거나, <b>문자 내용 복사</b> 후 카톡에 붙여넣어 주세요.<span class="sms-modal-en">Text the number below, or tap <b>Copy message</b> and paste it into KakaoTalk.</span>',
    toLabel: '받는 번호<span class="sms-modal-en">To</span>',
    copyTel: '번호 복사 · Copy',
    copyTelDone: '복사됨 · Copied',
    preview: '문자 내용 미리보기<span class="sms-modal-en">Message preview</span>',
    copyBtn: '📋 문자 내용 복사 · Copy',
    copyBtnDone: '✅ 복사됐어요! · Copied!',
    kakaoBtn: '💬 카톡으로 바로 보내기 · KakaoTalk',
    note: '휴대폰에서는 문자 앱이 바로 열립니다. PC에서는 번호로 문자 보내시거나 카톡에 그대로 붙여넣어 주세요.<span class="sms-modal-en">On a phone the SMS app opens right away. On a PC, text the number above or paste the copied message into KakaoTalk.</span>',
    copied: '복사됐어요! 카톡에 붙여넣기(Ctrl+V)로 그대로 보내실 수 있어요. · Copied! Paste it into KakaoTalk (Ctrl+V).',
    copiedTel: '번호가 복사됐어요! · Number copied!',
    copyFail: '복사가 안 됐어요. 미리보기 내용을 직접 선택해 복사해 주세요. · Copy failed — please select the text and copy it.',
    kakaoCopied: '문자 내용도 복사했어요. 열린 카톡 창에 붙여넣기(Ctrl+V) 해 주세요. · Message copied — paste it into KakaoTalk (Ctrl+V).',
    close: '닫기 · Close',
    countUnit: '자 · chars'
  };

  /* 모바일/태블릿인가? (터치 + 좁은 화면, 또는 Android/iOS UA) */
  function isMobileLike() {
    var ua = navigator.userAgent || '';
    var touch = (navigator.maxTouchPoints || 0) > 0;
    var width = Math.min(window.innerWidth || 9999, (window.screen && window.screen.width) || 9999);
    var uaMobile = /Android|iPhone|iPad|iPod|Windows Phone|IEMobile|Opera Mini|BlackBerry/i.test(ua) ||
      (/Macintosh/i.test(ua) && (navigator.maxTouchPoints || 0) > 1); // iPadOS 데스크톱 UA
    return uaMobile || (touch && width <= 1024);
  }

  /* sms:01077034456?body=... → { tel, body } */
  function parseSms(href) {
    var rest = String(href || '').replace(/^\s*sms:\s*/i, '');
    var q = rest.indexOf('?');
    var num = q === -1 ? rest : rest.slice(0, q);
    var query = q === -1 ? '' : rest.slice(q + 1);
    var body = '';
    if (query) {
      var pairs = query.split('&');
      for (var i = 0; i < pairs.length; i++) {
        var eq = pairs[i].indexOf('=');
        if (eq === -1) continue;
        var key = pairs[i].slice(0, eq).toLowerCase();
        if (key !== 'body' && key !== 'text') continue;
        var raw = pairs[i].slice(eq + 1).replace(/\+/g, ' ');
        try { body = decodeURIComponent(raw); } catch (e) { body = raw; }
        break;
      }
    }
    num = String(num || '').replace(/[^0-9+]/g, '');
    if (!num) num = DEFAULT_TEL;
    if (!body) body = DEFAULT_BODY;
    return { tel: num, body: inflowTag(body) };
  }

  function formatTel(tel) {
    var d = String(tel || '').replace(/[^0-9]/g, '');
    if (d.length === 11) return d.slice(0, 3) + '-' + d.slice(3, 7) + '-' + d.slice(7);
    if (d.length === 10) return d.slice(0, 3) + '-' + d.slice(3, 6) + '-' + d.slice(6);
    return String(tel || '');
  }

  var modal = null;
  var el = {};
  var current = { tel: DEFAULT_TEL, body: DEFAULT_BODY };
  var lastFocus = null;
  var copyTimer = null;
  var telTimer = null;

  function build() {
    if (modal) return modal;
    modal = document.createElement('div');
    modal.className = 'sms-modal';
    modal.id = 'smsModal';
    modal.hidden = true;
    modal.innerHTML =
      '<div class="sms-modal-backdrop" data-sms-close></div>' +
      '<div class="sms-modal-dialog" role="dialog" aria-modal="true" aria-labelledby="smsModalTitle" aria-describedby="smsModalNote">' +
        '<button type="button" class="sms-modal-x" data-sms-close aria-label="' + T.close + '">×</button>' +
        '<p class="sms-modal-eyebrow">' + T.eyebrow + '</p>' +
        '<h2 class="sms-modal-title" id="smsModalTitle">' + T.title + '</h2>' +
        '<p class="sms-modal-sub">' + T.sub + '</p>' +
        '<div class="sms-modal-to">' +
          '<span class="sms-modal-to-label">' + T.toLabel + '</span>' +
          '<strong class="sms-modal-tel" id="smsModalTel"></strong>' +
          '<button type="button" class="sms-modal-copytel" id="smsModalCopyTel">' + T.copyTel + '</button>' +
        '</div>' +
        '<div class="sms-modal-preview-box">' +
          '<div class="sms-modal-preview-head"><span>' + T.preview + '</span><span class="sms-modal-count" id="smsModalCount"></span></div>' +
          '<pre class="sms-modal-preview" id="smsModalBody" tabindex="0"></pre>' +
        '</div>' +
        '<div class="sms-modal-actions">' +
          '<button type="button" class="sms-modal-btn sms-modal-copy" id="smsModalCopy">' + T.copyBtn + '</button>' +
          '<a class="sms-modal-btn sms-modal-kakao" id="smsModalKakao" href="' + KAKAO + '" target="_blank" rel="noopener">' + T.kakaoBtn + '</a>' +
        '</div>' +
        '<p class="sms-modal-status" id="smsModalStatus" role="status" aria-live="polite"></p>' +
        '<p class="sms-modal-note" id="smsModalNote">' + T.note + '</p>' +
      '</div>';
    document.body.appendChild(modal);

    el.dialog = modal.querySelector('.sms-modal-dialog');
    el.tel = modal.querySelector('#smsModalTel');
    el.copyTel = modal.querySelector('#smsModalCopyTel');
    el.body = modal.querySelector('#smsModalBody');
    el.count = modal.querySelector('#smsModalCount');
    el.copy = modal.querySelector('#smsModalCopy');
    el.kakao = modal.querySelector('#smsModalKakao');
    el.status = modal.querySelector('#smsModalStatus');
    el.x = modal.querySelector('.sms-modal-x');

    modal.addEventListener('click', function (e) {
      var t = e.target;
      if (!t || !t.closest) return;
      if (t.closest('[data-sms-close]')) { closeModal(); return; }
      if (t.closest('#smsModalCopy')) { doCopyBody(); return; }
      if (t.closest('#smsModalCopyTel')) { doCopyTel(); return; }
    });

    /* 카톡을 열면서 본문도 클립보드에 넣어 바로 붙여넣기(Ctrl+V)만 하면 되게 */
    el.kakao.addEventListener('click', function () {
      copyText(current.body, function (ok) {
        if (ok) setStatus(T.kakaoCopied);
      });
    });

    return modal;
  }

  function setStatus(msg) {
    if (el.status) el.status.textContent = msg || '';
  }

  function copyText(text, cb) {
    var done = cb || function () {};
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-999px';
      ta.style.left = '-999px';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      try { ta.setSelectionRange(0, text.length); } catch (e) {}
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      done(ok);
    }
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        navigator.clipboard.writeText(text).then(function () { done(true); }, fallback);
      } catch (e) {
        fallback();
      }
    } else {
      fallback();
    }
  }

  function selectBody() {
    try {
      var range = document.createRange();
      range.selectNodeContents(el.body);
      var sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    } catch (e) {}
  }

  function doCopyBody() {
    copyText(current.body, function (ok) {
      if (ok) {
        setStatus(T.copied);
        el.copy.textContent = T.copyBtnDone;
        el.copy.classList.add('is-done');
      } else {
        setStatus(T.copyFail);
        selectBody();
      }
      if (copyTimer) clearTimeout(copyTimer);
      copyTimer = setTimeout(function () {
        el.copy.textContent = T.copyBtn;
        el.copy.classList.remove('is-done');
        if (el.status && el.status.textContent === T.copied) setStatus('');
      }, 2200);
    });
  }

  function doCopyTel() {
    copyText(formatTel(current.tel), function (ok) {
      setStatus(ok ? T.copiedTel : T.copyFail);
      if (ok) {
        el.copyTel.textContent = T.copyTelDone;
        if (telTimer) clearTimeout(telTimer);
        telTimer = setTimeout(function () { el.copyTel.textContent = T.copyTel; }, 1800);
      }
    });
  }

  function openModal(href, trigger) {
    build();
    var data = parseSms(href);
    current = data;
    lastFocus = trigger || document.activeElement;
    el.tel.textContent = formatTel(data.tel);
    el.body.textContent = data.body;
    el.count.textContent = data.body.length + T.countUnit;
    el.copy.textContent = T.copyBtn;
    el.copy.classList.remove('is-done');
    el.copyTel.textContent = T.copyTel;
    setStatus('');
    modal.hidden = false;
    document.documentElement.classList.add('sms-modal-open');
    try { if (el.x && el.x.focus) el.x.focus(); } catch (e) {}
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.documentElement.classList.remove('sms-modal-open');
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus(); } catch (e) {} }
    lastFocus = null;
  }

  function focusables() {
    if (!el.dialog) return [];
    var nodes = el.dialog.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])');
    var out = [];
    for (var i = 0; i < nodes.length; i++) {
      if (!nodes[i].disabled && nodes[i].offsetParent !== null) out.push(nodes[i]);
    }
    return out;
  }

  document.addEventListener('keydown', function (e) {
    if (!modal || modal.hidden) return;
    var key = e.key || '';
    if (key === 'Escape' || key === 'Esc' || e.keyCode === 27) {
      e.preventDefault();
      closeModal();
      return;
    }
    if (key === 'Tab' || e.keyCode === 9) {
      var list = focusables();
      if (!list.length) return;
      var first = list[0];
      var last = list[list.length - 1];
      var active = document.activeElement;
      var inside = el.dialog.contains(active);
      if (e.shiftKey && (active === first || !inside)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !inside)) {
        e.preventDefault();
        first.focus();
      }
    }
  }, false);

  /* 모든 sms: 링크에 일괄 적용 — document 위임 */
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (typeof e.button === 'number' && e.button !== 0) return;
    var t = e.target;
    var a = t && t.closest ? t.closest('a[href]') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (href.slice(0, 4).toLowerCase() !== 'sms:') return;
    if (isMobileLike()) return; /* 모바일/태블릿은 기존처럼 문자 앱이 바로 열린다 */
    e.preventDefault();
    openModal(href, a);
  }, false);

  window.SmsModal = {
    open: openModal,
    close: closeModal,
    parse: parseSms,
    isMobileLike: isMobileLike
  };
})();
/* ===== SMS-PC-MODAL END ===== */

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
