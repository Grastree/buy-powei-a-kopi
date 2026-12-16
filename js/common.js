/*
 * Shared helpers: settings loading, language, dark mode, formatting.
 * Exposed as window.KopiApp for the page scripts.
 */
(function () {
  "use strict";

  var STRINGS = window.KOPI_I18N;
  var LANGS = ["en", "zh"];
  var state = { lang: "en", config: null };

  function storageGet(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }
  function storageSet(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* private mode */ }
  }

  /* ---------- Text ---------- */

  // Interface string with {placeholders} filled in.
  function tr(key, vars) {
    var table = STRINGS[state.lang] || STRINGS.en;
    var text = table[key] != null ? table[key] : (STRINGS.en[key] != null ? STRINGS.en[key] : key);
    if (vars) {
      text = text.replace(/\{(\w+)\}/g, function (m, name) {
        return vars[name] != null ? vars[name] : m;
      });
    }
    return text;
  }

  // Pick the current language from a {en, zh} object in the JSON files.
  // Plain strings are returned as-is.
  function pick(value) {
    if (value == null) return "";
    if (typeof value === "string") return value;
    return value[state.lang] || value.en || value.zh || "";
  }

  function applyI18n(root) {
    (root || document).querySelectorAll("[data-i18n]").forEach(function (node) {
      node.textContent = tr(node.getAttribute("data-i18n"));
    });
    (root || document).querySelectorAll("[data-i18n-aria-label]").forEach(function (node) {
      node.setAttribute("aria-label", tr(node.getAttribute("data-i18n-aria-label")));
    });
  }

  /* ---------- Formatting ---------- */

  function locale() {
    return state.lang === "zh" ? "zh-SG" : "en-SG";
  }

  function formatMoney(amount, currency) {
    var whole = Number.isInteger(amount);
    try {
      return new Intl.NumberFormat(locale(), {
        style: "currency",
        currency: currency || "SGD",
        currencyDisplay: "code",
        minimumFractionDigits: whole ? 0 : 2,
        maximumFractionDigits: 2
      }).format(amount);
    } catch (e) {
      return (currency || "SGD") + " " + (whole ? amount : amount.toFixed(2));
    }
  }

  // Parse "YYYY-MM-DD" as a local date so it never shifts by a day.
  function parseDate(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || "");
    if (!m) return null;
    return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  }

  function formatDate(iso) {
    var d = parseDate(iso);
    if (!d) return iso || "";
    return new Intl.DateTimeFormat(locale(), { year: "numeric", month: "long", day: "numeric" }).format(d);
  }

  /* ---------- DOM ---------- */

  // Small element builder. Text is always set with textContent (never HTML).
  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        var v = attrs[k];
        if (v == null || v === false) return;
        if (k === "class") node.className = v;
        else if (k === "text") node.textContent = v;
        else if (k.slice(0, 2) === "on") node.addEventListener(k.slice(2), v);
        else node.setAttribute(k, v === true ? "" : v);
      });
    }
    (children || []).forEach(function (c) {
      if (c == null) return;
      node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return node;
  }

  // Only allow http(s) and relative URLs from the JSON files.
  function safeUrl(url, allowRelative) {
    if (typeof url !== "string" || !url.trim()) return null;
    var trimmed = url.trim();
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    if (allowRelative && !/^[a-z][a-z0-9+.-]*:/i.test(trimmed) && trimmed.indexOf("//") !== 0) return trimmed;
    return null;
  }

  async function loadJSON(path) {
    var res = await fetch(path, { cache: "no-cache" });
    if (!res.ok) throw new Error("HTTP " + res.status + " for " + path);
    return res.json();
  }

  function showLoadError(err) {
    console.error(err);
    var main = document.getElementById("main");
    if (!main) return;
    main.replaceChildren(
      el("div", { class: "card notice notice-error", role: "alert" }, [
        el("p", { "data-i18n": "loadError", text: tr("loadError") })
      ])
    );
  }

  /* ---------- Language ---------- */

  function setLang(lang, silent) {
    state.lang = LANGS.indexOf(lang) >= 0 ? lang : "en";
    document.documentElement.lang = state.lang === "zh" ? "zh-Hans" : "en";
    storageSet("kopi-lang", state.lang);
    applyI18n();
    updateBrand();
    updateThemeButton();
    if (!silent) document.dispatchEvent(new CustomEvent("kopi:langchange"));
  }

  function updateBrand() {
    if (!state.config) return;
    var name = pick(state.config.siteName);
    document.querySelectorAll("[data-site-name]").forEach(function (n) { n.textContent = name; });
    var pageKey = document.body.getAttribute("data-title-key");
    document.title = pageKey ? tr(pageKey) + " · " + name : name;
  }

  /* ---------- Theme ---------- */

  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function updateThemeButton() {
    var btn = document.getElementById("theme-toggle");
    if (!btn) return;
    var dark = currentTheme() === "dark";
    btn.textContent = dark ? "☀️" : "🌙";
    btn.setAttribute("aria-label", tr(dark ? "themeToLight" : "themeToDark"));
    btn.setAttribute("title", tr(dark ? "themeToLight" : "themeToDark"));
    btn.setAttribute("aria-pressed", dark ? "true" : "false");
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", dark ? "#1b1612" : "#f6eedf");
  }

  function toggleTheme() {
    var next = currentTheme() === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    storageSet("kopi-theme", next);
    updateThemeButton();
  }

  /* ---------- Init ---------- */

  function wireControls() {
    var langBtn = document.getElementById("lang-toggle");
    if (langBtn) langBtn.addEventListener("click", function () {
      setLang(state.lang === "en" ? "zh" : "en");
    });
    var themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) themeBtn.addEventListener("click", toggleTheme);

    // Follow the system setting until the visitor picks a theme themselves.
    if (window.matchMedia) {
      var mq = window.matchMedia("(prefers-color-scheme: dark)");
      var onChange = function (e) {
        if (storageGet("kopi-theme")) return;
        document.documentElement.setAttribute("data-theme", e.matches ? "dark" : "light");
        updateThemeButton();
      };
      if (mq.addEventListener) mq.addEventListener("change", onChange);
    }

    var year = document.getElementById("footer-year");
    if (year) year.textContent = String(new Date().getFullYear());
  }

  // Runs before settings load, so the controls work even if loading fails.
  function boot() {
    var stored = storageGet("kopi-lang");
    state.lang = LANGS.indexOf(stored) >= 0 ? stored : "en";
    wireControls();
    setLang(state.lang, true);
  }

  // Called by each page once config.json has loaded.
  function init(config) {
    state.config = config;
    var stored = storageGet("kopi-lang");
    var lang = LANGS.indexOf(stored) >= 0 ? stored : config.defaultLanguage;
    setLang(lang, true);
    renderSocialLinks(config.socialLinks);
  }

  function renderSocialLinks(links) {
    var holder = document.getElementById("social-links");
    if (!holder || !Array.isArray(links)) return;
    var items = links
      .map(function (l) { return { url: safeUrl(l.url), label: l.label }; })
      .filter(function (l) { return l.url; });
    holder.replaceChildren.apply(holder, items.map(function (l) {
      return el("a", { href: l.url, target: "_blank", rel: "noopener noreferrer", "data-label": "" }, [pick(l.label)]);
    }));
    holder.hidden = items.length === 0;
    if (items.length) {
      document.addEventListener("kopi:langchange", function () {
        holder.querySelectorAll("a").forEach(function (a, i) { a.textContent = pick(items[i].label); });
      });
    }
  }

  window.KopiApp = {
    tr: tr,
    pick: pick,
    el: el,
    safeUrl: safeUrl,
    formatMoney: formatMoney,
    formatDate: formatDate,
    parseDate: parseDate,
    loadJSON: loadJSON,
    showLoadError: showLoadError,
    init: init,
    get lang() { return state.lang; }
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
