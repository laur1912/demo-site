/* Empowered Therapy revamp: behavior for the team directory, home team section, services finder, blog filters, forms and small page tools. No data leaves the page. */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); };
  var params = new URLSearchParams(location.search);
  var TEAM = window.ET_TEAM || [];
  var BIOS = window.ET_BIOS || {};

  function initials(n) { return n.split(" ").filter(Boolean).slice(0, 2).map(function (w) { return w[0]; }).join("").toUpperCase(); }
  function card(t, i) {
    var href = BIOS[t.key] || t.live;
    return '<li style="animation-delay:' + Math.min(i, 8) * 40 + 'ms"><article class="et-tcard">' +
      '<div class="et-tcard-photo">' + (t.photo ? '<img src="' + esc(t.photo) + '" alt="' + esc(t.name) + ', ' + esc(t.lic) + '" loading="lazy" decoding="async" width="246" height="246">' : '<span class="et-initials">' + esc(initials(t.name)) + '</span>') + '</div>' +
      '<div class="et-tcard-body"><h3 class="et-tcard-name">' + esc(t.name) + '</h3>' +
      '<p class="et-tcard-lic">' + esc(t.lic) + '</p><p class="et-tcard-pro">' + esc(t.pronouns) + '</p>' +
      (t.aud.length ? '<ul class="et-pills" aria-label="Works with">' + t.aud.map(function (a) { return '<li>' + esc(a) + '</li>'; }).join("") + '</ul>' : '') +
      '<a class="et-tcard-cta" href="' + esc(href) + '">Learn more<span class="et-sr"> about ' + esc(t.name) + '</span></a></div></article></li>';
  }

  /* ---------- Team directory: dropdown multi-selects, session type switch, active tags, clear all ---------- */
  (function directory() {
    var root = $("#et-dir"); if (!root || !TEAM.length) return;
    var GROUPS = [["specs", "Specialty", "specialty"], ["mods", "Modality", "modality"], ["ins", "Insurance", "insurance"], ["states", "State", "state"], ["lang", "Language", "language"]];
    var sel = { specs: [], mods: [], ins: [], states: [], lang: [], mode: [], aud: [] };
    var dds = $("#et-dds", root), grid = $("#et-grid", root), count = $("#et-count", root), clear = $("#et-clear", root), active = $("#et-active", root), tags = $("#et-active-tags", root);
    function values(k) { var s = {}; TEAM.forEach(function (t) { t[k].forEach(function (v) { s[v] = 1; }); }); return Object.keys(s).sort(function (a, b) { return a.localeCompare(b); }); }
    dds.innerHTML = GROUPS.map(function (g) {
      return '<div class="et-dd" data-key="' + g[0] + '" data-tax="' + g[2] + '"><button type="button" class="et-dd-trigger" aria-expanded="false" aria-haspopup="true"><span class="et-dd-label">' + g[1] + '</span><span class="et-dd-arrow" aria-hidden="true"></span></button>' +
        '<div class="et-dd-panel" role="group" aria-label="' + g[1] + '">' + values(g[0]).map(function (v) { return '<label class="et-dd-item"><input type="checkbox" value="' + esc(v) + '"><span>' + esc(v) + '</span></label>'; }).join("") + '</div></div>';
    }).join("");
    function closeAll(except) { $$(".et-dd", dds).forEach(function (d) { if (d !== except) { d.classList.remove("is-open"); $(".et-dd-trigger", d).setAttribute("aria-expanded", "false"); } }); }
    $$(".et-dd", dds).forEach(function (d) {
      var trig = $(".et-dd-trigger", d), key = d.getAttribute("data-key");
      trig.addEventListener("click", function (e) { e.stopPropagation(); var open = !d.classList.contains("is-open"); closeAll(d); d.classList.toggle("is-open", open); trig.setAttribute("aria-expanded", open ? "true" : "false"); });
      d.addEventListener("keydown", function (e) { if (e.key === "Escape") { closeAll(); trig.focus(); } });
      $$("input", d).forEach(function (cb) { cb.addEventListener("change", function () { toggle(key, cb.value, cb.checked); }); });
    });
    document.addEventListener("click", function (e) { if (!dds.contains(e.target)) closeAll(); });
    function toggle(key, v, on) { var i = sel[key].indexOf(v); if (on && i < 0) sel[key].push(v); if (!on && i >= 0) sel[key].splice(i, 1); render(); }
    $$("[data-mode]", root).forEach(function (b) { b.addEventListener("click", function () { var v = b.getAttribute("data-mode"); sel.mode = sel.mode[0] === v ? [] : [v]; render(); }); });
    $$("[data-aud]", root).forEach(function (b) { b.addEventListener("click", function () { var v = b.getAttribute("data-aud"); sel.aud = sel.aud[0] === v ? [] : [v]; render(); }); });
    function any() { return Object.keys(sel).some(function (k) { return sel[k].length; }); }
    function clearAll() { Object.keys(sel).forEach(function (k) { sel[k] = []; }); render(); }
    clear.addEventListener("click", clearAll);
    function render() {
      /* a therapist matches when, for every group with a selection, they have at least one of the selected values */
      var list = TEAM.filter(function (t) { return Object.keys(sel).every(function (k) { return !sel[k].length || sel[k].some(function (v) { return t[k].indexOf(v) >= 0; }); }); });
      count.textContent = list.length + " therapist" + (list.length === 1 ? "" : "s");
      grid.innerHTML = list.length ? list.map(card).join("") : '<li class="et-empty"><p>No therapists match those filters.</p><button type="button" class="et-btn et-btn-sm" id="et-empty-clear">Clear filters</button></li>';
      var ec = $("#et-empty-clear", grid); if (ec) ec.addEventListener("click", clearAll);
      $$(".et-dd", dds).forEach(function (d) { var key = d.getAttribute("data-key"), n = sel[key].length, g = GROUPS.filter(function (x) { return x[0] === key; })[0]; $(".et-dd-label", d).textContent = g[1] + (n ? " (" + n + ")" : ""); $$("input", d).forEach(function (cb) { cb.checked = sel[key].indexOf(cb.value) >= 0; }); });
      $$("[data-mode]", root).forEach(function (b) { b.setAttribute("aria-pressed", sel.mode[0] === b.getAttribute("data-mode") ? "true" : "false"); });
      $$("[data-aud]", root).forEach(function (b) { b.setAttribute("aria-pressed", sel.aud[0] === b.getAttribute("data-aud") ? "true" : "false"); });
      clear.disabled = !any();
      var items = []; Object.keys(sel).forEach(function (k) { sel[k].forEach(function (v) { items.push([k, v]); }); });
      active.classList.toggle("is-on", items.length > 0);
      tags.innerHTML = items.map(function (it) { return '<span class="et-atag">' + esc(it[1]) + '<button type="button" aria-label="Remove ' + esc(it[1]) + '" data-k="' + it[0] + '" data-v="' + esc(it[1]) + '">&times;</button></span>'; }).join("");
      $$("button", tags).forEach(function (b) { b.addEventListener("click", function () { toggle(b.getAttribute("data-k"), b.getAttribute("data-v"), false); }); });
    }
    /* deep links, e.g. our-team.html?audience=Couples or ?modality=EMDR */
    var map = { audience: "aud", specialty: "specs", modality: "mods", insurance: "ins", state: "states", language: "lang", mode: "mode" };
    Object.keys(map).forEach(function (p) { var v = params.get(p); if (!v) return; var all = p === "audience" || p === "mode" ? null : values(map[p]); if (!all || all.indexOf(v) >= 0) sel[map[p]] = [v]; });
    render();
  })();

  /* ---------- Home: small team section filtered by who the therapist works with ---------- */
  (function homeTeam() {
    var root = $("#et-home-team"); if (!root || !TEAM.length) return;
    var grid = $("#et-home-grid", root), more = $("#et-home-more", root), note = $("#et-home-note", root), cur = "Individuals";
    var words = { Individuals: "individuals", Couples: "couples", Teens: "teens", Children: "children", Families: "families" };
    function render() {
      var list = TEAM.filter(function (t) { return t.aud.indexOf(cur) >= 0; });
      /* show a rotating set of eight so the section stays small */
      var start = cur === "Individuals" ? 6 : 0, show = list.slice(start, start + 8); if (show.length < 8) show = list.slice(0, 8);
      grid.innerHTML = show.map(card).join("");
      note.textContent = "Showing " + show.length + " of " + list.length + " therapists who work with " + words[cur] + ".";
      more.textContent = "See all " + list.length + " therapists for " + words[cur];
      more.href = "our-team.html?audience=" + encodeURIComponent(cur);
      $$("[data-haud]", root).forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-haud") === cur ? "true" : "false"); });
    }
    $$("[data-haud]", root).forEach(function (b) { b.addEventListener("click", function () { cur = b.getAttribute("data-haud"); render(); }); });
    render();
  })();

  /* ---------- Generic tabs: [data-tabs] with buttons [data-tab] and panels [data-panel] ---------- */
  $$("[data-tabs]").forEach(function (wrap) {
    var tabs = $$("[data-tab]", wrap);
    function pick(name) { tabs.forEach(function (t) { var on = t.getAttribute("data-tab") === name; t.setAttribute("aria-selected", on ? "true" : "false"); t.tabIndex = on ? 0 : -1; }); $$("[data-panel]", wrap).forEach(function (p) { p.hidden = p.getAttribute("data-panel") !== name; }); }
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { pick(t.getAttribute("data-tab")); });
      t.addEventListener("keydown", function (e) { var n = e.key === "ArrowRight" ? tabs[(i + 1) % tabs.length] : e.key === "ArrowLeft" ? tabs[(i - 1 + tabs.length) % tabs.length] : null; if (n) { e.preventDefault(); n.focus(); pick(n.getAttribute("data-tab")); } });
    });
  });

  /* ---------- All Services: browse by group, or type to search every service ---------- */
  (function services() {
    var root = $("#et-svc"); if (!root) return;
    var search = $("#et-svc-search", root), groups = $$(".et-svc-group", root), status = $("#et-svc-status", root), btns = $$("[data-group]", root), cur = "all";
    function apply() {
      var q = (search.value || "").trim().toLowerCase(), shown = 0;
      groups.forEach(function (g) {
        var inGroup = cur === "all" || g.getAttribute("data-g") === cur, n = 0;
        $$("li", g).forEach(function (li) { var ok = !q || li.textContent.toLowerCase().indexOf(q) >= 0 || (li.getAttribute("data-kw") || "").indexOf(q) >= 0; li.hidden = !ok; if (ok) n++; });
        g.hidden = !(inGroup || q) || n === 0; if (!g.hidden) shown += n;
      });
      status.textContent = q ? (shown ? shown + " match" + (shown === 1 ? "" : "es") + ' for "' + search.value.trim() + '"' : 'Nothing matches "' + search.value.trim() + '" yet. Whatever you are dealing with, our intake team can point you to the right therapist.') : "";
      btns.forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-group") === cur ? "true" : "false"); });
    }
    btns.forEach(function (b) { b.addEventListener("click", function () { cur = b.getAttribute("data-group"); apply(); }); });
    search.addEventListener("input", apply); apply();
  })();

  /* ---------- Blog: topic chips and search ---------- */
  (function blog() {
    var root = $("#et-blog"); if (!root) return;
    var search = $("#et-blog-search", root), btns = $$("[data-topic]", root), items = $$("[data-topics]", root), status = $("#et-blog-status", root), cur = "all";
    function apply() {
      var q = (search.value || "").trim().toLowerCase(), n = 0;
      items.forEach(function (li) { var ok = (cur === "all" || li.getAttribute("data-topics").split("|").indexOf(cur) >= 0) && (!q || li.textContent.toLowerCase().indexOf(q) >= 0); li.hidden = !ok; if (ok) n++; });
      status.textContent = n + " article" + (n === 1 ? "" : "s") + " shown";
      btns.forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-topic") === cur ? "true" : "false"); });
    }
    btns.forEach(function (b) { b.addEventListener("click", function () { cur = b.getAttribute("data-topic"); apply(); }); });
    search.addEventListener("input", apply); apply();
  })();

  /* ---------- Article: reading progress and table of contents highlight ---------- */
  (function article() {
    var bar = $(".et-progress"), main = $(".et-article-main"); if (!bar || !main) return;
    var links = $$(".et-toc a");
    function on() {
      var r = main.getBoundingClientRect(), total = r.height - window.innerHeight * 0.6, p = Math.max(0, Math.min(1, -r.top / (total || 1)));
      bar.style.transform = "scaleX(" + p + ")";
      var curId = null; links.forEach(function (a) { var h = document.getElementById(a.getAttribute("href").slice(1)); if (h && h.getBoundingClientRect().top < 160) curId = h.id; });
      links.forEach(function (a) { a.classList.toggle("is-on", a.getAttribute("href").slice(1) === curId); });
    }
    window.addEventListener("scroll", on, { passive: true }); on();
  })();

  /* ---------- Forms: two-step request form, prefill from the page or the link ---------- */
  $$("form[data-steps]").forEach(function (f) {
    var steps = $$(".et-formstep", f), bar = $(".et-stepbar span", f), note = $(".et-stepnote", f), i = 0;
    function show(n) { i = n; steps.forEach(function (s, k) { s.hidden = k !== n; }); if (bar) bar.style.width = ((n + 1) / steps.length * 100) + "%"; if (note) note.textContent = "Step " + (n + 1) + " of " + steps.length; var first = $("input:not([type=radio]),select,textarea", steps[n]); if (first && n > 0) first.focus(); }
    $$("[data-next]", f).forEach(function (b) { b.addEventListener("click", function () { show(Math.min(steps.length - 1, i + 1)); }); });
    $$("[data-back]", f).forEach(function (b) { b.addEventListener("click", function () { show(Math.max(0, i - 1)); }); });
    f.addEventListener("submit", function () { steps.forEach(function (s) { s.hidden = true; }); if (bar) bar.style.width = "100%"; if (note) note.textContent = "Sent"; });
    show(0);
  });
  (function prefill() {
    var topic = params.get("topic"), who = params.get("therapist");
    $$("[data-fill='topic']").forEach(function (el) { if (!topic) return; if (el.tagName === "SELECT") { $$("option", el).forEach(function (o) { if (o.value === topic) el.value = topic; }); } else if (el.type === "radio") { el.checked = el.value === topic; } });
    $$("[data-fill='therapist']").forEach(function (el) { if (who) el.value = who; });
    $$("[data-show='therapist']").forEach(function (el) { if (who) { el.hidden = false; el.textContent = "You asked about working with " + who + ". We will pass that along to intake."; } });
    /* home page: the "What brings you to therapy?" choice carries into the request form */
    var homeSel = $("#et-home-topic");
    if (homeSel) $$(".et-chips [role='tab']").forEach(function (t) { t.addEventListener("click", function () { var v = t.textContent.replace(/\s+/g, " ").trim(); $$("option", homeSel).forEach(function (o) { if (o.value === v) homeSel.value = v; }); }); });
  })();

  /* ---------- Careers: pick your license to see which opening fits ---------- */
  (function jobs() {
    var root = $("#et-jobs"); if (!root) return;
    var out = $("#et-job-note", root);
    $$("[data-lic]", root).forEach(function (b) {
      b.addEventListener("click", function () {
        var m = b.getAttribute("data-lic");
        $$("[data-lic]", root).forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        $$(".et-job", root).forEach(function (d) { var on = d.getAttribute("data-job") === m; d.classList.toggle("is-match", on); d.open = on; });
        out.textContent = b.getAttribute("data-note");
      });
    });
  })();
})();
