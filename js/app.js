(function () {
  var STORAGE_KEY = "samurai-cash-lang";
  var dict = window.SC_I18N || {};

  function currentLang() {
    var saved = localStorage.getItem(STORAGE_KEY);
    return saved === "en" ? "en" : "ru";
  }

  function t(key) {
    var lang = currentLang();
    return (dict[lang] && dict[lang][key]) || (dict.ru && dict.ru[key]) || key;
  }

  function applyI18n() {
    var lang = currentLang();
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
    });
    var titleKey = document.body.getAttribute("data-title");
    var descKey = document.body.getAttribute("data-desc");
    if (titleKey) document.title = t(titleKey);
    var desc = document.querySelector('meta[name="description"]');
    if (desc && descKey) desc.setAttribute("content", t(descKey));
    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === lang ? "true" : "false");
    });
    document.querySelectorAll(".error").forEach(function (el) {
      if (!el.textContent) return;
      var field = document.getElementById(el.id.replace(/-error$/, ""));
      if (field && field.getAttribute("aria-invalid") === "true") {
        var map = {
          fullName: "applyNameError",
          email: "applyEmailError",
          site: "applySiteError",
          trafficType: "applyTypeError",
          geo: "applyGeoError",
          about: "applyAboutError",
          consent: "applyConsentError"
        };
        if (map[field.id]) el.textContent = t(map[field.id]);
      }
    });
    var menuBtn = document.querySelector("[data-menu-btn]");
    if (menuBtn) {
      var open = document.querySelector("[data-nav]") && document.querySelector("[data-nav]").classList.contains("is-open");
      menuBtn.setAttribute("aria-label", t(open ? "menuClose" : "menuOpen"));
    }
  }

  function setLang(lang) {
    localStorage.setItem(STORAGE_KEY, lang === "en" ? "en" : "ru");
    applyI18n();
  }

  function markCurrent() {
    var path = location.pathname.split("/").pop() || "index.html";
    if (path === "") path = "index.html";
    document.querySelectorAll("[data-nav] a").forEach(function (link) {
      var href = link.getAttribute("href");
      if (href === path || (path === "index.html" && href === "./") || (path === "index.html" && href === "index.html")) {
        link.setAttribute("aria-current", "page");
      }
    });
  }

  function setupMenu() {
    var btn = document.querySelector("[data-menu-btn]");
    var nav = document.querySelector("[data-nav]");
    if (!btn || !nav) return;
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.setAttribute("aria-label", t(open ? "menuClose" : "menuOpen"));
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        btn.setAttribute("aria-expanded", "false");
      });
    });
  }

  function setupLang() {
    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setLang(btn.getAttribute("data-lang"));
      });
    });
  }

  function emailOk(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function setupForm() {
    var form = document.getElementById("partner-form");
    var status = document.getElementById("form-status");
    var again = document.getElementById("form-again");
    if (!form || !status) return;

    function setError(id, key) {
      var field = document.getElementById(id);
      var err = document.getElementById(id + "-error");
      if (field) field.setAttribute("aria-invalid", key ? "true" : "false");
      if (err) err.textContent = key ? t(key) : "";
    }

    function validate() {
      var ok = true;
      var name = form.fullName.value.trim();
      var email = form.email.value.trim();
      var site = form.site.value.trim();
      var type = form.trafficType.value;
      var geo = form.geo.value.trim();
      var about = form.about.value.trim();
      var consent = form.consent.checked;

      setError("fullName", name ? "" : "applyNameError");
      setError("email", emailOk(email) ? "" : "applyEmailError");
      setError("site", site ? "" : "applySiteError");
      setError("trafficType", type ? "" : "applyTypeError");
      setError("geo", geo ? "" : "applyGeoError");
      setError("about", about.length >= 20 ? "" : "applyAboutError");
      setError("consent", consent ? "" : "applyConsentError");

      if (!name || !emailOk(email) || !site || !type || !geo || about.length < 20 || !consent) ok = false;
      return ok;
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!validate()) {
        var first = form.querySelector("[aria-invalid='true']");
        if (first) first.focus();
        return;
      }
      form.classList.add("is-hidden");
      status.classList.add("is-visible");
      status.setAttribute("tabindex", "-1");
      status.focus();
      status.scrollIntoView({ block: "start" });
    });

    if (again) {
      again.addEventListener("click", function () {
        form.reset();
        form.classList.remove("is-hidden");
        status.classList.remove("is-visible");
        ["fullName", "email", "site", "trafficType", "geo", "about", "consent"].forEach(function (id) {
          setError(id, "");
        });
        form.fullName.focus();
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyI18n();
    markCurrent();
    setupMenu();
    setupLang();
    setupForm();
  });
})();
