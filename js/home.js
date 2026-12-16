/* Home page: profile and tip picker. */
(function () {
  "use strict";
  var app = window.KopiApp;
  var el = app.el;

  var config, tip;
  var selection = { custom: false, amount: null };

  function fmt(n) { return app.formatMoney(n, tip.currency); }

  /* ---------- Profile ---------- */

  function renderProfile() {
    var p = config.profile || {};
    var img = document.getElementById("profile-photo");
    var photo = app.safeUrl(p.photo, true);
    if (photo) {
      img.src = photo;
      img.alt = app.pick(p.photoAlt) || p.name || "";
      img.hidden = false;
    } else {
      img.hidden = true;
    }
    document.getElementById("greeting").textContent = app.pick(p.greeting);
    document.getElementById("intro").textContent = app.pick(p.message);
    var tagline = document.getElementById("tagline");
    tagline.textContent = app.pick(p.tagline);
    tagline.hidden = !tagline.textContent;
  }

  /* ---------- Amount options ---------- */

  function amountOption(id, value, emoji, title, sub, checked) {
    var input = el("input", {
      type: "radio", name: "amount", id: id, value: value, checked: checked
    });
    input.addEventListener("change", onOptionChange);
    return el("div", { class: "amount-option" }, [
      input,
      el("label", { for: id }, [
        el("span", { class: "amount-emoji", "aria-hidden": "true", text: emoji }),
        el("span", { class: "amount-value", text: title }),
        el("span", { class: "amount-sub", text: sub })
      ])
    ]);
  }

  function renderOptions() {
    var grid = document.getElementById("amount-grid");
    var presets = (tip.presetAmounts || []).filter(function (p) {
      return typeof p.amount === "number" && p.amount > 0;
    });
    var nodes = presets.map(function (p, i) {
      var checked = !selection.custom && selection.amount === p.amount;
      return amountOption("amount-" + i, String(p.amount), p.emoji || "☕", fmt(p.amount), app.pick(p.label), checked);
    });
    if (tip.allowCustomAmount !== false) {
      nodes.push(amountOption("amount-custom", "custom", app.tr("customEmoji"), app.tr("customLabel"), app.tr("customSub"), selection.custom));
    }
    grid.replaceChildren.apply(grid, nodes);
    grid.classList.toggle("amount-grid-3", nodes.length === 3);

    var limits = customLimits();
    document.getElementById("custom-label").textContent = app.tr("customAmountLabel", { currency: tip.currency });
    document.getElementById("custom-hint").textContent = app.tr("customHint", { min: fmt(limits.min), max: fmt(limits.max) });
    var input = document.getElementById("custom-amount");
    input.min = String(limits.min);
    input.max = String(limits.max);
  }

  function customLimits() {
    var c = tip.customAmount || {};
    var min = typeof c.min === "number" && c.min > 0 ? c.min : 1;
    var max = typeof c.max === "number" && c.max >= min ? c.max : 1000;
    return { min: min, max: max };
  }

  function onOptionChange(e) {
    if (e.target.value === "custom") {
      selection.custom = true;
      updateCustomVisibility();
      document.getElementById("custom-amount").focus();
    } else {
      selection.custom = false;
      selection.amount = Number(e.target.value);
      updateCustomVisibility();
    }
    updatePayButton();
  }

  function updateCustomVisibility() {
    document.getElementById("custom-wrap").hidden = !selection.custom;
  }

  /* ---------- Validation ---------- */

  // Returns { amount } or { error }.
  function readCustomAmount() {
    var input = document.getElementById("custom-amount");
    var raw = (input.value || "").trim();
    var limits = customLimits();
    if (!raw) return { error: null, empty: true };
    if (!/^\d+(\.\d+)?$/.test(raw)) return { error: app.tr("errorInvalid") };
    if (/\.\d{3,}$/.test(raw)) return { error: app.tr("errorDecimals") };
    var n = Number(raw);
    if (!isFinite(n) || n <= 0) return { error: app.tr("errorInvalid") };
    if (n < limits.min || n > limits.max) {
      return { error: app.tr("errorRange", { min: fmt(limits.min), max: fmt(limits.max) }) };
    }
    return { amount: Math.round(n * 100) / 100 };
  }

  function currentAmount() {
    if (!selection.custom) return { amount: selection.amount };
    return readCustomAmount();
  }

  /* ---------- PayPal link ---------- */

  function amountForUrl(n) {
    return Number.isInteger(n) ? String(n) : n.toFixed(2);
  }

  function buildPayLink(amount) {
    var template = (tip.paypal && tip.paypal.linkTemplate) || "";
    var url = template
      .split("{amount}").join(encodeURIComponent(amountForUrl(amount)))
      .split("{currency}").join(encodeURIComponent(tip.currency));
    // Only ever send visitors to an https PayPal address.
    return /^https:\/\/(www\.)?(paypal\.me|paypal\.com)\//i.test(url) ? url : null;
  }

  function isConfigured() {
    var template = (tip.paypal && tip.paypal.linkTemplate) || "";
    return template && template.indexOf("YOUR_PAYPAL_USERNAME") === -1 && buildPayLink(1) !== null;
  }

  function updatePayButton() {
    var btn = document.getElementById("pay-btn");
    var label = document.getElementById("pay-btn-label");
    var error = document.getElementById("custom-error");
    var input = document.getElementById("custom-amount");
    var result = currentAmount();

    error.textContent = selection.custom && result.error ? result.error : "";
    input.setAttribute("aria-invalid", selection.custom && result.error ? "true" : "false");

    var link = result.amount ? buildPayLink(result.amount) : null;
    if (link) {
      btn.href = link;
      btn.removeAttribute("aria-disabled");
      label.textContent = app.tr("payWith", { amount: fmt(result.amount) });
    } else {
      btn.removeAttribute("href");
      btn.setAttribute("aria-disabled", "true");
      label.textContent = app.tr("payWith", {
        amount: result.amount ? fmt(result.amount) : tip.currency + " …"
      });
    }
  }

  /* ---------- Page ---------- */

  function render() {
    renderProfile();
    renderOptions();
    updateCustomVisibility();
    updatePayButton();
    document.getElementById("config-notice").hidden = isConfigured();
  }

  async function start() {
    try {
      config = await app.loadJSON("data/config.json");
    } catch (err) {
      app.showLoadError(err);
      return;
    }
    tip = config.tipping || {};
    tip.currency = (tip.currency || "SGD").toUpperCase();
    app.init(config);

    var presets = tip.presetAmounts || [];
    var hasDefault = presets.some(function (p) { return p.amount === tip.defaultAmount; });
    if (hasDefault) selection.amount = tip.defaultAmount;
    else if (presets.length) selection.amount = presets[0].amount;
    else selection.custom = true;

    document.getElementById("custom-amount").addEventListener("input", updatePayButton);
    document.getElementById("pay-btn").addEventListener("click", function (e) {
      if (this.getAttribute("aria-disabled") === "true") {
        e.preventDefault();
        if (selection.custom) document.getElementById("custom-amount").focus();
      }
    });
    document.addEventListener("kopi:langchange", render);

    render();
    document.getElementById("main").removeAttribute("aria-busy");
  }

  start();
})();
