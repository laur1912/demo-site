/* True Haven landing pages: interactions. Everything a visitor taps is kept in TH.picks and shown in the form. */
(function () {
  "use strict";
  var d = document, TH = (window.TH = window.TH || {});
  TH.picks = {}; TH.order = [];
  var $ = function (s, r) { return (r || d).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); };
  d.documentElement.classList.remove("no-js");

  TH.summaryText = function () {
    return TH.order.filter(function (k) { return TH.picks[k] && TH.picks[k].value; })
      .map(function (k) { return TH.picks[k].label + ": " + TH.picks[k].value; }).join(" | ");
  };
  TH.set = function (key, label, value) {
    if (TH.order.indexOf(key) < 0) TH.order.push(key);
    TH.picks[key] = { label: label, value: value };
    var txt = TH.summaryText();
    $$("[data-summary]").forEach(function (el) {
      el.hidden = !txt;
      el.innerHTML = "";
      if (!txt) return;
      var b = d.createElement("b"); b.textContent = "You told us: "; el.appendChild(b);
      el.appendChild(d.createTextNode(txt.replace(/ \| /g, "; ") + "."));
    });
    $$('input[name="lp_answers"]').forEach(function (i) { i.value = txt; });
    if (key === "plan") $$('select[name="insurance"]').forEach(function (s) {
      for (var i = 0; i < s.options.length; i++) if (s.options[i].value === value) s.selectedIndex = i;
    });
    d.dispatchEvent(new CustomEvent("th:picks", { detail: { key: key, value: value, text: txt } }));
  };
  function toForm() {
    var f = $("#start"); if (!f) return;
    f.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth", block: "start" });
    var first = $("#start input:not([type=hidden]), #start select"); if (first) setTimeout(function () { try { first.focus({ preventScroll: true }); } catch (e) {} }, 500);
  }
  TH.toForm = toForm;

  // image fallbacks: initials for a headshot, the practice name for the logo
  $$("img[data-fb]").forEach(function (img) {
    function fb() { var s = d.createElement("span"); s.className = "ph"; s.textContent = img.getAttribute("data-fb"); s.setAttribute("aria-hidden", "true"); if (img.parentNode) img.parentNode.replaceChild(s, img); }
    img.addEventListener("error", fb); if (img.complete && img.naturalWidth === 0 && img.src) fb();
  });
  $$(".logo img").forEach(function (img) {
    function fb() { img.closest(".logo").classList.add("noimg"); }
    img.addEventListener("error", fb); if (img.complete && img.naturalWidth === 0) fb();
  });

  // chips: single choice inside a [data-group], or several with data-multi
  $$("[data-group]").forEach(function (g) {
    var key = g.getAttribute("data-group"), label = g.getAttribute("data-label") || key, multi = g.hasAttribute("data-multi");
    var btns = $$("[data-val]", g);
    btns.forEach(function (b) {
      if (!b.hasAttribute("aria-pressed")) b.setAttribute("aria-pressed", "false");
      b.addEventListener("click", function () {
        if (multi) b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") === "true" ? "false" : "true");
        else btns.forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        var vals = btns.filter(function (x) { return x.getAttribute("aria-pressed") === "true"; }).map(function (x) { return x.getAttribute("data-val"); });
        TH.set(key, label, vals.join(", "));
        var show = b.getAttribute("data-show");
        if (show) {
          var host = g.closest("[data-panels]") || d;
          $$("[data-panel]", host).forEach(function (p) { p.hidden = p.getAttribute("data-panel") !== show; });
        }
        g.dispatchEvent(new CustomEvent("th:change", { bubbles: true, detail: { key: key, values: vals } }));
      });
    });
  });

  // tabs
  $$("[role=tablist]").forEach(function (tl) {
    var tabs = $$("[role=tab]", tl);
    function pick(t, focus) {
      tabs.forEach(function (x) {
        var on = x === t; x.setAttribute("aria-selected", on ? "true" : "false"); x.tabIndex = on ? 0 : -1;
        var p = d.getElementById(x.getAttribute("aria-controls")); if (p) p.hidden = !on;
      });
      if (focus) t.focus();
      if (tl.getAttribute("data-key")) TH.set(tl.getAttribute("data-key"), tl.getAttribute("data-label"), t.getAttribute("data-val") || t.textContent.trim());
    }
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { pick(t); });
      t.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight") pick(tabs[(i + 1) % tabs.length], true);
        if (e.key === "ArrowLeft") pick(tabs[(i - 1 + tabs.length) % tabs.length], true);
      });
    });
  });

  // paced dot (trauma page)
  $$("[data-dot]").forEach(function (b) {
    var lane = d.getElementById(b.getAttribute("data-dot")), live = d.getElementById(b.getAttribute("data-live"));
    b.addEventListener("click", function () {
      var on = lane.classList.toggle("run");
      b.textContent = on ? "Stop the dot" : "Start the dot";
      b.setAttribute("aria-pressed", on ? "true" : "false");
      if (live) live.textContent = on ? "The dot is moving side to side. Follow it with your eyes for a few breaths, then stop it whenever you like." : "Stopped. In a real session your therapist sets the pace and checks in with you the whole way.";
    });
  });

  // tally (ADHD page)
  $$("[data-tally]").forEach(function (box) {
    var out = d.getElementById(box.getAttribute("data-tally")), ticks = $$(".tick", box);
    ticks.forEach(function (t) {
      t.setAttribute("aria-pressed", "false");
      t.addEventListener("click", function () {
        t.setAttribute("aria-pressed", t.getAttribute("aria-pressed") === "true" ? "false" : "true");
        var on = ticks.filter(function (x) { return x.getAttribute("aria-pressed") === "true"; });
        var n = on.length;
        out.hidden = n === 0;
        $("[data-count]", out).textContent = n + " of " + ticks.length;
        $("[data-msg]", out).textContent = n >= 5 ? "That is a lot to carry every day. These are the things ADHD therapy works on, one at a time." : n >= 2 ? "Each of these is something a therapist can help you build a plan around." : "Even one of these can wear a person down. It is worth a conversation.";
        TH.set("familiar", "Sounds familiar", on.map(function (x) { return x.getAttribute("data-val"); }).join(", "));
      });
    });
  });

  // flip cards
  $$(".flip").forEach(function (f) {
    f.setAttribute("aria-pressed", "false");
    f.addEventListener("click", function () { f.setAttribute("aria-pressed", f.getAttribute("aria-pressed") === "true" ? "false" : "true"); });
  });

  // insurance plan chips
  $$("[data-plan]").forEach(function (b) {
    b.setAttribute("aria-pressed", "false");
    b.addEventListener("click", function () {
      $$("[data-plan]").forEach(function (x) { x.setAttribute("aria-pressed", x.getAttribute("data-plan") === b.getAttribute("data-plan") ? "true" : "false"); });
      TH.set("plan", "Insurance plan", b.getAttribute("data-plan"));
      $$("[data-plan-note]").forEach(function (n) { n.textContent = b.getAttribute("data-plan") + " is added to your request. We will check your benefits before your first visit."; });
    });
  });

  // ask for a therapist, generic "go to the form" buttons
  $$("[data-ask]").forEach(function (b) { b.addEventListener("click", function () { TH.set("therapist", "Would like to meet", b.getAttribute("data-ask")); toForm(); }); });
  $$("[data-go]").forEach(function (b) { b.addEventListener("click", function (e) { e.preventDefault(); toForm(); }); });

  // hero check-in (two questions) and therapist match (three questions)
  $$("[data-flow]").forEach(function (flow) {
    var need = (flow.getAttribute("data-flow") || "").split(","), res = $("[data-flow-result]", flow), done = {};
    flow.addEventListener("th:change", function (e) {
      done[e.detail.key] = e.detail.values;
      var ready = need.every(function (k) { return done[k] && done[k].length; });
      if (!ready || !res) return;
      res.hidden = false;
      var matchWrap = d.getElementById(flow.getAttribute("data-match") || "");
      if (matchWrap) {
        var wb = $('[data-group="who"] [aria-pressed="true"]', flow), who = wb ? (wb.getAttribute("data-aud") || "") : "", cards = $$(".tcard", matchWrap), hit = [];
        cards.forEach(function (c) {
          var ok = !who || (" " + (c.getAttribute("data-aud") || "") + " ").indexOf(" " + who + " ") > -1 || c.getAttribute("data-aud") === "all";
          c.classList.toggle("match", ok); if (ok) hit.push(c.getAttribute("data-name"));
        });
        var names = $("[data-names]", res);
        if (names) names.textContent = hit.length ? hit.slice(0, 3).join(", ") + (hit.length > 3 ? " and " + (hit.length - 3) + " more" : "") : "our care coordinator will suggest a fit";
      }
    });
  });

  // steps on the path
  $$(".pstep button").forEach(function (b) { b.addEventListener("click", function () { $$(".pstep").forEach(function (p) { p.classList.toggle("on", p === b.parentNode); }); }); });

  // multi-step form
  $$("[data-steps]").forEach(function (form) {
    var steps = $$(".fstep", form), bar = $(".progress i", form), lab = $("[data-step-label]", form), i = 0;
    function show(n) {
      i = n; steps.forEach(function (s, k) { s.hidden = k !== n; });
      if (bar) bar.style.width = Math.round(((n + 1) / steps.length) * 100) + "%";
      if (lab) lab.textContent = "Step " + (n + 1) + " of " + steps.length;
    }
    $$("[data-next]", form).forEach(function (b) {
      b.addEventListener("click", function () {
        var bad = $$("input,select,textarea", steps[i]).filter(function (f) { return !f.checkValidity(); })[0];
        if (bad) { bad.reportValidity(); return; }
        show(Math.min(i + 1, steps.length - 1));
      });
    });
    $$("[data-back]", form).forEach(function (b) { b.addEventListener("click", function () { show(Math.max(i - 1, 0)); }); });
    show(0);
  });

  // preview forms never send anything
  $$("form[data-preview]").forEach(function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = $(".sent", f.parentNode); if (ok) { ok.hidden = false; ok.focus(); }
      f.hidden = true;
    });
  });

  // gentle reveal
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion:reduce)").matches) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { threshold: 0.08 });
    $$(".reveal").forEach(function (el) { io.observe(el); });
  } else $$(".reveal").forEach(function (el) { el.classList.add("in"); });
})();
