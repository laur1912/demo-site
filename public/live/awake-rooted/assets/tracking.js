// Awake & Rooted: tracking for every page on start.awakeandrootedwellness.com.
// Loaded in the <head> of each page. Runs only on the live hostname, so previews
// and local copies never send visits, leads or conversions.
(function () {
  var LIVE_HOST = "start.awakeandrootedwellness.com"; // must equal "host" in clients/sites.json
  var GA4_ID = "G-3L573F3H98";                        // the client's Google Analytics property, the same one on their Wix site
  var ADS_SEND_TO = "AW-18033853250/5BtrCPH2o9IdEMKGm5dD"; // "A&R - LP Form Submit conversion page" in the client's Google Ads. Turns on the Google Ads tag on every page and the conversion on thank-you.

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  var adsOk = /^AW-[A-Za-z0-9]+\/[A-Za-z0-9_-]+$/.test(ADS_SEND_TO);
  var adsId = adsOk ? ADS_SEND_TO.split("/")[0] : "";
  window.lmrAds = adsOk ? "on" : "off: Google Ads conversion not filled in yet";
  if (location.hostname !== LIVE_HOST) {
    window.lmrTracking = "off: this is not the live hostname";
    return;
  }
  window.lmrTracking = "on";
  var s = document.createElement("script");
  s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA4_ID;
  document.head.appendChild(s);
  gtag("js", new Date());
  gtag("config", GA4_ID);
  if (adsId) gtag("config", adsId);

  // The thank-you page is where a form lead is counted, once per form submit. A submit is recognised by the
  // submissionGuid HubSpot adds to its redirect, or by the mark live.js leaves when the form is sent. A reload
  // is not counted again, and an earlier look at this page can never use up a real lead's count.
  if (/\/thank-you(\.html)?\/?$/.test(location.pathname)) {
    var guid = (location.search.match(/[?&]submissionGuid=([^&]+)/) || [])[1] || "";
    var seen = false;
    try {
      var mark = sessionStorage.getItem("lp_submit") || "";
      var counted = JSON.parse(sessionStorage.getItem("lp_counted") || "[]");
      seen = counted.indexOf(guid || mark || "direct") !== -1;
      sessionStorage.setItem("lp_counted", JSON.stringify(counted.concat(guid, mark, "direct").filter(Boolean)));
    } catch (e) {}
    if (!seen) {
      gtag("event", "generate_lead", { form_location: "landing page" }); // Google Analytics lead event
      if (adsOk) gtag("event", "conversion", { send_to: ADS_SEND_TO });  // Google Ads conversion
    }
  }
})();
