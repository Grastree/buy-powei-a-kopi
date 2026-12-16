/* My Giving Journey page: personal donation history from data/giving.json. */
(function () {
  "use strict";
  var app = window.KopiApp;
  var el = app.el;

  var data;
  var donations = [];
  var yearFilter = "all";
  var lastTrigger = null;

  function normalise(list) {
    return (Array.isArray(list) ? list : [])
      .filter(function (d) { return d && app.parseDate(d.date) && typeof d.amount === "number"; })
      .map(function (d) {
        return {
          date: d.date,
          year: d.date.slice(0, 4),
          charity: d.charity,
          website: app.safeUrl(d.website),
          amount: d.amount,
          currency: (d.currency || "SGD").toUpperCase(),
          receipt: app.safeUrl(d.receipt, true),
          note: d.note
        };
      })
      .sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : 0; });
  }

  function visible() {
    return yearFilter === "all"
      ? donations
      : donations.filter(function (d) { return d.year === yearFilter; });
  }

  /* ---------- Summary ---------- */

  function renderStats(list) {
    var totals = {};
    var charities = {};
    list.forEach(function (d) {
      totals[d.currency] = Math.round(((totals[d.currency] || 0) + d.amount) * 100) / 100;
      charities[(d.charity && (d.charity.en || d.charity.zh)) || String(d.charity)] = true;
    });
    var totalText = Object.keys(totals).length
      ? Object.keys(totals).map(function (c) { return app.formatMoney(totals[c], c); }).join(" + ")
      : app.formatMoney(0, "SGD");

    var stats = document.getElementById("stats");
    stats.replaceChildren(
      stat(app.tr("statTotal"), totalText),
      stat(app.tr("statDonations"), String(list.length)),
      stat(app.tr("statCharities"), String(Object.keys(charities).length))
    );
  }

  function stat(label, value) {
    return el("div", { class: "stat" }, [
      el("dt", { class: "stat-label", text: label }),
      el("dd", { class: "stat-value", text: value })
    ]);
  }

  /* ---------- Year filter ---------- */

  function renderFilter() {
    var select = document.getElementById("year-filter");
    var years = [];
    donations.forEach(function (d) { if (years.indexOf(d.year) === -1) years.push(d.year); });
    var opts = [el("option", { value: "all", text: app.tr("filterAll") })].concat(
      years.map(function (y) { return el("option", { value: y, text: y }); })
    );
    select.replaceChildren.apply(select, opts);
    select.value = yearFilter;
    document.getElementById("filter-wrap").hidden = years.length < 2;
  }

  /* ---------- List ---------- */

  function renderList(list) {
    var ol = document.getElementById("donation-list");
    var empty = document.getElementById("empty-state");
    empty.hidden = list.length > 0;
    ol.replaceChildren.apply(ol, list.map(donationCard));
  }

  function donationCard(d) {
    var actions = [];
    if (d.website) {
      actions.push(el("a", {
        class: "btn btn-ghost btn-small", href: d.website, target: "_blank", rel: "noopener noreferrer"
      }, [app.tr("visitWebsite") + " ↗", el("span", { class: "visually-hidden", text: " " + app.tr("opensNewTab") })]));
    }
    if (d.receipt) {
      actions.push(el("button", {
        class: "btn btn-secondary btn-small", type: "button",
        onclick: function (e) { openReceipt(d, e.currentTarget); }
      }, ["🧾 " + app.tr("viewReceipt")]));
    } else {
      actions.push(el("span", { class: "receipt-missing", text: app.tr("noReceipt") }));
    }

    var note = app.pick(d.note);
    return el("li", { class: "card donation" }, [
      el("div", { class: "donation-head" }, [
        el("time", { class: "donation-date", datetime: d.date, text: app.formatDate(d.date) }),
        el("span", { class: "donation-amount", text: app.formatMoney(d.amount, d.currency) })
      ]),
      el("h3", { class: "donation-charity", text: app.pick(d.charity) }),
      note ? el("p", { class: "donation-note", text: note }) : null,
      el("div", { class: "donation-actions" }, actions)
    ]);
  }

  /* ---------- Receipt dialog ---------- */

  function isImage(url) {
    return /\.(png|jpe?g|gif|webp|svg|avif)(\?.*)?$/i.test(url);
  }

  function openReceipt(d, trigger) {
    var dialog = document.getElementById("receipt-dialog");
    // PDFs and other files just open in a new tab.
    if (!isImage(d.receipt) || typeof dialog.showModal !== "function") {
      window.open(d.receipt, "_blank", "noopener");
      return;
    }
    lastTrigger = trigger;
    var title = app.tr("receiptDialogTitle", { charity: app.pick(d.charity), date: app.formatDate(d.date) });
    document.getElementById("receipt-title").textContent = title;
    var img = document.getElementById("receipt-img");
    img.src = d.receipt;
    img.alt = title;
    document.getElementById("receipt-open").href = d.receipt;
    dialog.showModal();
  }

  function setupDialog() {
    var dialog = document.getElementById("receipt-dialog");
    document.getElementById("receipt-close").addEventListener("click", function () { dialog.close(); });
    // Click on the backdrop closes it.
    dialog.addEventListener("click", function (e) {
      if (e.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", function () {
      document.getElementById("receipt-img").removeAttribute("src");
      if (lastTrigger) lastTrigger.focus();
    });
  }

  /* ---------- Page ---------- */

  function render() {
    document.getElementById("giving-intro").textContent = app.pick(data.intro);
    document.getElementById("sample-banner").hidden = data.isSampleData !== true;
    renderFilter();
    var list = visible();
    renderStats(list);
    renderList(list);
  }

  async function start() {
    var config;
    try {
      var results = await Promise.all([app.loadJSON("data/config.json"), app.loadJSON("data/giving.json")]);
      config = results[0];
      data = results[1] || {};
    } catch (err) {
      app.showLoadError(err);
      return;
    }
    app.init(config);
    donations = normalise(data.donations);

    document.getElementById("year-filter").addEventListener("change", function (e) {
      yearFilter = e.target.value;
      render();
    });
    setupDialog();
    document.addEventListener("kopi:langchange", render);

    render();
    document.getElementById("main").removeAttribute("aria-busy");
  }

  start();
})();
