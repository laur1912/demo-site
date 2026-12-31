// MindWell NYC: tracking for every page on start.mindwellnyc.com.
// Loaded in the <head> of each page. Runs only on the live hostname, so previews
// and local copies never send visits, leads or conversions.
(function () {
  var LIVE_HOST = "start.mindwellnyc.com"; // must equal "host" in clients/sites.json
  var GA4_ID = "G-97GRH5RWLX";            // the same Google Analytics property as mindwellnyc.com
  var ADS_TAG = "AW-852573262";           // MindWell's Google Ads tag (302-466-1964), the same one on mindwellnyc.com
  var ADS_SEND_TO = "";                   // ONE LINE TO FILL: send_to of the "Subdomain form submit" conversion Kay creates in Google Ads, e.g. "AW-852573262/AbCdEf..."

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  var adsOk = /^AW-[A-Za-z0-9]+\/[A-Za-z0-9_-]+$/.test(ADS_SEND_TO);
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
  gtag("config", ADS_TAG);

  // A form lead is counted on the thank-you page, once per submit. HubSpot adds submissionGuid to its
  // redirect; a reload of the same page is not counted twice.
  if (/\/thank-you(\.html)?\/?$/.test(location.pathname)) {
    var guid = (location.search.match(/[?&]submissionGuid=([^&]+)/) || [])[1] || "direct";
    var seen = false;
    try {
      var counted = JSON.parse(sessionStorage.getItem("lp_counted") || "[]");
      seen = counted.indexOf(guid) !== -1;
      sessionStorage.setItem("lp_counted", JSON.stringify(counted.concat(guid)));
    } catch (e) {}
    if (!seen) {
      gtag("event", "generate_lead", { form_location: "landing page" });
      if (adsOk) gtag("event", "conversion", { send_to: ADS_SEND_TO });
    }
  }
})();
