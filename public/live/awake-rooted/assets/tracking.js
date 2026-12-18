// Awake & Rooted: tracking for every page on start.awakeandrootedwellness.com.
// Loaded in the <head> of each page. Runs only on the live hostname, so previews
// and local copies never send visits, leads or conversions.
(function () {
  var LIVE_HOST = "start.awakeandrootedwellness.com"; // must equal "host" in clients/sites.json
  var GA4_ID = "G-3L573F3H98";                        // the client's Google Analytics property, the same one on their Wix site
  var ADS_SEND_TO = ""; // TODO GOOGLE ADS (account 215-472-1452 is suspended, Dec 17 2026): paste the lead form conversion's send_to here, like "AW-123456789/AbCdEfGhIjKl". This one line turns on the Google Ads tag on every page and the conversion on thank-you.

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

  // The thank-you page is where a form lead is counted. Once per visit, so a refresh does not count twice.
  if (/\/thank-you(\.html)?\/?$/.test(location.pathname)) {
    var seen = false;
    try { seen = sessionStorage.getItem("lp_lead_sent") === "1"; sessionStorage.setItem("lp_lead_sent", "1"); } catch (e) {}
    if (!seen) {
      gtag("event", "generate_lead", { form_location: "landing page" }); // Google Analytics lead event
      if (adsOk) gtag("event", "conversion", { send_to: ADS_SEND_TO });  // Google Ads conversion
    }
  }
})();
