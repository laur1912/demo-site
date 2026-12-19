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
