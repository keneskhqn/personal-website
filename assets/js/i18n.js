/* Translations: applies strings from assets/lang/{en,kk,ru}.js to the page.
   - data-i18n="key"                       → element text
   - data-i18n-attr="attr:key;attr2:key2"  → element attributes (alt, aria-label, content, placeholder)
   - data-i18n-template="key"              → text with {slot} placeholders; the element's children
                                             with data-slot="slot" (e.g. links) are put in their place
   The selected language is saved in localStorage under "lang". Default: English. */
(function () {
  "use strict";

  var SUPPORTED = ["en", "kk", "ru"];
  var DEFAULT_LANG = "en";
  var STORAGE_KEY = "lang";
  var dictionaries = window.I18N || {};
  var currentLang = DEFAULT_LANG;

  function readSaved() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      return null;
    }
  }

  function save(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* storage blocked: language still changes for this page view */
    }
  }

  /* Looks up a key in the current language, falling back to English. */
  function t(key) {
    var dict = dictionaries[currentLang] || {};
    if (Object.prototype.hasOwnProperty.call(dict, key)) return dict[key];
    var fallback = dictionaries[DEFAULT_LANG] || {};
    return Object.prototype.hasOwnProperty.call(fallback, key) ? fallback[key] : null;
  }

  function applyTemplates() {
    document.querySelectorAll("[data-i18n-template]").forEach(function (el) {
      var value = t(el.getAttribute("data-i18n-template"));
      if (value === null) return;
      var slots = {};
      el.querySelectorAll("[data-slot]").forEach(function (child) {
        slots[child.getAttribute("data-slot")] = child;
      });
      while (el.firstChild) el.removeChild(el.firstChild);
      value.split(/(\{\w+\})/).forEach(function (part) {
        var slot = /^\{\w+\}$/.test(part) ? slots[part.slice(1, -1)] : null;
        el.appendChild(slot || document.createTextNode(part));
      });
    });
  }

  function applyTranslations() {
    applyTemplates();

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var value = t(el.getAttribute("data-i18n"));
      if (value !== null) el.textContent = value;
    });

    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var parts = pair.split(":");
        if (parts.length !== 2) return;
        var value = t(parts[1].trim());
        if (value !== null) el.setAttribute(parts[0].trim(), value);
      });
    });

    document.documentElement.lang = currentLang;

    document.querySelectorAll(".lang-switch [data-lang]").forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.getAttribute("data-lang") === currentLang));
    });
  }

  function setLanguage(lang) {
    currentLang = SUPPORTED.indexOf(lang) !== -1 ? lang : DEFAULT_LANG;
    save(currentLang);
    applyTranslations();
    document.dispatchEvent(new CustomEvent("i18n:change", { detail: { lang: currentLang } }));
  }

  document.querySelectorAll(".lang-switch [data-lang]").forEach(function (button) {
    button.addEventListener("click", function () {
      setLanguage(button.getAttribute("data-lang"));
    });
  });

  var saved = readSaved();
  currentLang = SUPPORTED.indexOf(saved) !== -1 ? saved : DEFAULT_LANG;
  applyTranslations();
  document.documentElement.classList.remove("i18n-pending");

  /* Used by contact.js for translated validation messages. */
  window.i18n = {
    t: t,
    setLanguage: setLanguage,
    getLanguage: function () { return currentLang; }
  };
})();
