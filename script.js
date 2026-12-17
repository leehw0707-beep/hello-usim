/* HelloUSIM — language switcher + document checker */
(function () {
  "use strict";

  var SUPPORTED = ["en", "zh", "vi", "th", "uz", "ne", "id", "km", "ru", "ko"];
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
    var body = SMS_BODY.replace("%DOC%", docLabel);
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
    var initial = fromQuery() || fromStorage() || fromBrowser() || DEFAULT_LANG;
    applyLang(initial, { save: false, scroll: false });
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
