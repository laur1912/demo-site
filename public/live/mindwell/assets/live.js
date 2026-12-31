// MindWell landing pages: draws MindWell's real HubSpot form in every .hs-slot, and a few small behaviours.
// The form is the one on mindwellnyc.com's ad pages (portal 46824683, form fcceae99). After a submit it goes to
// thank-you on this subdomain, where the lead is counted. Outside the live hostname the form shows but cannot send.
(function () {
  var d = document, cfg = window.MW_FORM; d.documentElement.classList.add("js");
  var isLive = cfg && location.hostname === cfg.liveHost;
  var slots = [].slice.call(d.querySelectorAll(".hs-slot"));
  function build() {
    slots.forEach(function (slot, i) {
      slot.id = slot.id || "hs-slot-" + i;
      hbspt.forms.create({
        portalId: cfg.portalId, formId: cfg.formId, region: cfg.region, target: "#" + slot.id,
        redirectUrl: cfg.redirectUrl,
        onFormReady: function () {
          if (isLive) return;
          var f = slot.querySelector("form");
          if (f) f.addEventListener("submit", function (e) { e.preventDefault(); e.stopImmediatePropagation(); }, true);
          [].forEach.call(slot.querySelectorAll("input[type=submit],button[type=submit]"), function (b) { b.disabled = true; b.value = "Preview: sending is off"; });
        }
      });
    });
  }
  if (cfg && slots.length) {
    if (!isLive) slots.forEach(function (s) { var n = d.createElement("p"); n.className = "hs-note"; n.textContent = "Preview link: this is MindWell's real form. Sending is switched off until the page is on start.mindwellnyc.com."; s.parentNode.insertBefore(n, s); });
    var s = d.createElement("script"); s.src = "https://js.hsforms.net/forms/embed/v2.js"; s.charset = "utf-8"; s.onload = build; d.head.appendChild(s);
  }
  // Phone bar steps aside while a form is on screen.
  var st = d.querySelector(".sticky");
  if (st && "IntersectionObserver" in window) {
    var seen = new Set();
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { e.isIntersecting ? seen.add(e.target) : seen.delete(e.target); }); st.classList.toggle("off", seen.size > 0); }, { rootMargin: "0px 0px -80px 0px" });
    d.querySelectorAll(".form").forEach(function (f) { io.observe(f); });
  }
})();
