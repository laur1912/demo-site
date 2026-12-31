// LMR landing pages on hello.marketinglmr.com: the form settings every page shares.
// ONE-LINE SWITCH: to use a cloned HubSpot form (one whose own redirect is https://hello.marketinglmr.com/thank-you),
// replace the id on the FORM_ID line with the clone's id. Nothing else changes.
// Clone, made Dec 18, 2026: ea2be862-2fa4-4b4a-ba30-563bde42d88d  ("Subdomain Lead Form (hello.marketinglmr.com)")
(function () {
  var LIVE_HOST = "hello.marketinglmr.com";
  var FORM_ID = "c3caf058-598f-4cbd-aec5-d917e8b41349"; // today: LMR's live lead form (also used on marketinglmr.com)
  var onLive = location.hostname === LIVE_HOST;
  var thanks = onLive ? "https://" + LIVE_HOST + "/thank-you" : new URL("thank-you.html", location.href).href;
  window.LMR_HS = { region: "na1", portalId: "40014661", formId: FORM_ID, redirectUrl: thanks, live: onLive };
})();

// Lead hand-off for the booking calendar on thank-you.html (added Dec 31, 2026; same idea as marketinglmr.com).
// 1. Keeps the first utm tags and gclid of the visit.
// 2. When the form is sent, saves the email, those tags and the page in this site's own storage, so the
//    thank-you page knows who just asked and can show Tori's open times.
(function () {
  var KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid"];
  try {
    var q = new URLSearchParams(location.search), got = {}, any = false;
    KEYS.forEach(function (k) { var v = q.get(k); if (v) { got[k] = v; any = true; } });
    if (any && !sessionStorage.getItem("lmr_utms")) sessionStorage.setItem("lmr_utms", JSON.stringify({ utms: got, referrer: document.referrer || "" }));
  } catch (e) {}
  function save(email) {
    if (!email) return;
    var t = {};
    try { t = JSON.parse(sessionStorage.getItem("lmr_utms") || "{}") || {}; } catch (e) {}
    try {
      localStorage.setItem("lmr_lead", JSON.stringify({ email: String(email).trim(), utms: t.utms || {}, page: location.href.split(/[?#]/)[0], referrer: t.referrer || document.referrer || "", at: Date.now() }));
    } catch (e) {}
  }
  // HubSpot's form events arrive as window messages. The "before" one is a list of fields, the "after" one an object.
  window.addEventListener("message", function (e) {
    var d = e.data;
    if (!d || typeof d !== "object" || d.type !== "hsFormCallback" || d.id !== window.LMR_HS.formId) return;
    if (d.eventName === "onFormSubmitted" && d.data && d.data.submissionValues) save(d.data.submissionValues.email);
    else if (d.eventName === "onBeforeFormSubmit" && Array.isArray(d.data)) d.data.forEach(function (f) { if (f && f.name === "email") save(f.value); });
  });
})();
