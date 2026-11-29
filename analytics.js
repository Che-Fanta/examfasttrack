/* ExamFastTrack analytics (GoatCounter: cookieless, no consent banner needed).
   To switch on: set GC_CODE to the GoatCounter site code, e.g. 'examfasttrack'
   for https://examfasttrack.goatcounter.com. Empty = no tracking at all. */
(function () {
  var GC_CODE = '';
  if (!GC_CODE) return;
  window.goatcounter = { endpoint: 'https://' + GC_CODE + '.goatcounter.com/count' };
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  document.head.appendChild(s);

  // Count clicks on Udemy buttons as events: "udemy/<course-slug>", titled with the page they came from.
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="udemy.com"]');
    if (!a || !window.goatcounter || !window.goatcounter.count) return;
    var m = a.href.match(/\/course\/([^/?#]+)/);
    window.goatcounter.count({
      path: 'udemy/' + (m ? m[1] : 'other'),
      title: 'Udemy click from ' + location.pathname,
      event: true
    });
  });
})();
