/* Live pages only: loads True Haven's own HubSpot form (new forms editor embed) and passes the
   visitor's taps into it. Event and method names are from HubSpot's "Global form events" reference:
   hs-form-event:on-ready, hs-form-event:on-submission:success, HubSpotFormsV4.getFormFromEvent,
   getFormFieldValues, setFieldValue, getRedirectUrl. Field names look like "0-1/message". */
(function () {
  "use strict";
  var C = window.TH_LIVE; if (!C) return;
  var isLive = location.hostname === C.host;
  var testing = /[?&]th_form=1(&|$)/.test(location.search); // shows the real form on a preview link, for the one planned test
  var frames = document.querySelectorAll(".hs-form-frame");
  if (!frames.length) return;
  if (!isLive && !testing) {
    Array.prototype.forEach.call(document.querySelectorAll("[data-form-fallback]"), function (n) { n.hidden = false; });
    return;
  }
  var THANK_YOU = "https://" + C.host + "/thank-you";
  var forms = [], lastWritten = "";
  var OWN = /\/(lp_answers|landing_page_answers)$/, NOTE = /\/(message|comments?|how_can_we_help(_you)?|anything_else)$/;
  function fill(form) {
    var txt = (window.TH && window.TH.summaryText) ? window.TH.summaryText() : "";
    if (!txt || !form || !form.getFormFieldValues) return;
    Promise.resolve(form.getFormFieldValues()).then(function (vals) {
      (vals || []).forEach(function (f) {
        if (OWN.test(f.name)) form.setFieldValue(f.name, txt);
        else if (NOTE.test(f.name) && (!f.value || f.value === lastWritten)) form.setFieldValue(f.name, txt);
      });
      lastWritten = txt;
    }).catch(function () {});
  }
  window.addEventListener("hs-form-event:on-ready", function (ev) {
    var f = window.HubSpotFormsV4 && window.HubSpotFormsV4.getFormFromEvent(ev);
    if (f) { forms.push(f); fill(f); }
  });
  document.addEventListener("th:picks", function () { forms.forEach(fill); });
  window.addEventListener("hs-form-event:on-submission:success", function (ev) {
    var f = window.HubSpotFormsV4 && window.HubSpotFormsV4.getFormFromEvent(ev);
    var url = ""; try { url = (f && f.getRedirectUrl && f.getRedirectUrl()) || ""; } catch (e) {}
    // If the form in HubSpot is set to redirect, HubSpot moves the tab itself. If it shows a message
    // instead, send the visitor to the thank-you page on this subdomain, where the conversion counts.
    if (!url && isLive) window.location.href = THANK_YOU;
  });
  var s = document.createElement("script");
  s.src = "https://js-" + C.region + ".hsforms.net/forms/embed/" + C.portalId + ".js"; s.defer = true;
  document.head.appendChild(s);
})();
