/* Runs in <head> before the page is painted.
   1. Marks that JavaScript is available (enables the ☰ menu and language switcher).
   2. If a non-English language was saved, hides the page until i18n.js has applied it,
      so visitors do not see a flash of English. A safety timeout always shows the page.
   3. If main.js did not run (e.g. it failed to load), removes the "js" class once the page has
      loaded, so the no-JS layout is used: all sections visible and the nav expanded. */
(function () {
  "use strict";
  var root = document.documentElement;
  root.classList.add("js");

  var saved = null;
  try {
    saved = localStorage.getItem("lang");
  } catch (e) {
    /* storage blocked: stay in English */
  }

  if (saved === "kk" || saved === "ru") {
    root.lang = saved;
    root.classList.add("i18n-pending");
    setTimeout(function () {
      root.classList.remove("i18n-pending");
    }, 1000);
  }

  window.addEventListener("load", function () {
    if (!root.classList.contains("main-ready")) root.classList.remove("js");
  });
})();
