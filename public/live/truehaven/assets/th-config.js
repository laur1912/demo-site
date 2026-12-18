/* True Haven landing pages: the settings a person may need to change.
   FORM_ID is the HubSpot form shown on every page (portal 247901814, region na2).
   - "b6eab54e-28a9-4983-b638-39e83b09d420" is the form the Wix pages use today. HubSpot sends
     the visitor to www.truehaventherapy.com/thankyou after a submit.
   - "433c62a1-3c2d-496e-9098-b13076e9f99f" is "Subdomain Lead Form", the clone these pages use since Dec 18, 2026.
     HubSpot sends the visitor to https://start.truehaventherapy.com/thank-you. Do not edit the original form
     while the Wix pages still use it.
   - To use a cloned form that sends the visitor to https://start.truehaventherapy.com/thank-you,
     replace the id on the FORM_ID line with the clone's id. That is the only change needed. */
window.TH_CONFIG = {
  FORM_ID: "433c62a1-3c2d-496e-9098-b13076e9f99f",   // "Subdomain Lead Form", a clone made Dec 18, 2026. It sends the visitor to https://start.truehaventherapy.com/thank-you
  GA4_ID: "",        // True Haven's Analytics property is G-P6ZN20DJC0. Leave empty to keep Analytics off on these pages.
  CHAT: false        // true loads the "Questions? Start here" chat bubble the main site shows. Not tested on this address.
};
