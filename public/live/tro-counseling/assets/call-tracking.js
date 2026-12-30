/* Counts a tap on the practice's phone number as a "Click to call" conversion in Tro Counseling's Google Ads.
   Loaded on the landing pages only. The 988 and 911 links are never counted. */
(function () {
  'use strict';
  var CALL_SEND_TO = 'AW-18627890943/yAkbCIz65tgdEP-dvLJF'; // "Click to call" event snippet
  var PHONE = 'tel:+14132039693';
  var sent = false;
  document.addEventListener('click', function (e) {
    var link = e.target.closest && e.target.closest('a[href^="tel:"]');
    if (!link || link.getAttribute('href') !== PHONE) return;
    // lmrTracking is "on" only on the live address. One count for each page view, however often the number is tapped.
    if (sent || window.lmrTracking !== 'on') return;
    sent = true;
    // The link opens the phone as usual. It does not wait for Google.
    window.gtag('event', 'conversion', { send_to: CALL_SEND_TO, value: 1.0, currency: 'USD' });
  });
})();
