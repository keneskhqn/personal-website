/* Contact form: client-side validation with translated messages.
   On a valid submit it opens the visitor's email app via mailto: — nothing is sent to any server.
   Without JavaScript the form falls back to the browser's own mailto: submit. */
(function () {
  "use strict";

  var form = document.getElementById("contact-form");
  if (!form) return;

  var EMAIL = "alkhaydar2017@gmail.com";
  var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  var MIN_MESSAGE_LENGTH = 10;

  var fields = {
    name: form.elements.name,
    email: form.elements.email,
    message: form.elements.message
  };
  var statusEl = document.getElementById("cf-status");
  var errors = {};
  var statusKey = null;
  var submitted = false;

  form.noValidate = true; /* our own translated messages replace the browser's */

  function t(key) {
    return window.i18n ? window.i18n.t(key) : key;
  }

  function validate() {
    var name = fields.name.value.trim();
    var email = fields.email.value.trim();
    var message = fields.message.value.trim();
    errors = {};

    if (!name) errors.name = "contact.form.error.nameRequired";

    if (!email) errors.email = "contact.form.error.emailRequired";
    else if (!EMAIL_PATTERN.test(email)) errors.email = "contact.form.error.emailInvalid";

    if (!message) errors.message = "contact.form.error.messageRequired";
    else if (message.length < MIN_MESSAGE_LENGTH) errors.message = "contact.form.error.messageShort";

    return Object.keys(errors).length === 0;
  }

  function render() {
    Object.keys(fields).forEach(function (name) {
      var input = fields[name];
      var errorEl = document.getElementById(input.getAttribute("aria-describedby"));
      if (errors[name]) {
        input.setAttribute("aria-invalid", "true");
        errorEl.textContent = t(errors[name]);
      } else {
        input.removeAttribute("aria-invalid");
        errorEl.textContent = "";
      }
    });
    statusEl.textContent = statusKey ? t(statusKey) : "";
  }

  function buildMailto() {
    var body = fields.message.value.trim() +
      "\n\n— " + fields.name.value.trim() + "\n" + fields.email.value.trim();
    return "mailto:" + EMAIL +
      "?subject=" + encodeURIComponent(t("contact.form.subject")) +
      "&body=" + encodeURIComponent(body);
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    submitted = true;
    statusKey = null;

    if (!validate()) {
      render();
      var firstInvalid = Object.keys(fields).filter(function (n) { return errors[n]; })[0];
      fields[firstInvalid].focus();
      return;
    }

    statusKey = "contact.form.status";
    render();
    window.location.href = buildMailto();
  });

  /* After the first submit attempt, update messages while the visitor types. */
  form.addEventListener("input", function () {
    if (!submitted) return;
    validate();
    statusKey = null;
    render();
  });

  document.addEventListener("i18n:change", render);
})();
