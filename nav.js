/* HelloUSIM — mobile menu toggle (every page, <=1199px) */
(function () {
  "use strict";
  var toggle = document.getElementById("navToggle");
  var menu = document.getElementById("mobileMenu");
  if (!toggle || !menu) return;

  var body = document.body;
  var backdrop = null;
  var LABEL_OPEN = toggle.getAttribute("data-label-open") || "메뉴 열기 · Open menu";
  var LABEL_CLOSE = toggle.getAttribute("data-label-close") || "메뉴 닫기 · Close menu";

  function ensureBackdrop() {
    if (backdrop) return backdrop;
    backdrop = document.createElement("div");
    backdrop.className = "mm-backdrop";
    backdrop.hidden = true;
    body.appendChild(backdrop);
    backdrop.addEventListener("click", function () { close(false); });
    return backdrop;
  }

  function isOpen() {
    return toggle.getAttribute("aria-expanded") === "true";
  }

  function open() {
    menu.hidden = false;
    menu.classList.add("is-open");
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", LABEL_CLOSE);
    body.classList.add("menu-open");
    ensureBackdrop().hidden = false;
  }

  function close(returnFocus) {
    if (!isOpen()) return;
    menu.classList.remove("is-open");
    menu.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", LABEL_OPEN);
    body.classList.remove("menu-open");
    if (backdrop) backdrop.hidden = true;
    if (returnFocus) toggle.focus();
  }

  toggle.addEventListener("click", function () {
    if (isOpen()) close(false);
    else open();
  });

  menu.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a") : null;
    if (a) close(false);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && isOpen()) close(true);
  });

  document.addEventListener("click", function (e) {
    if (!isOpen()) return;
    if (menu.contains(e.target) || toggle.contains(e.target)) return;
    close(false);
  });

  var resizeTimer = null;
  window.addEventListener("resize", function () {
    if (resizeTimer) window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(function () {
      if (window.innerWidth > 1199) close(false);
    }, 120);
  });

  window.HelloUSIMNav = { open: open, close: close, isOpen: isOpen };
})();
