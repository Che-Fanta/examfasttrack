/* ExamFastTrack — "Free today" Udemy coupons + sale prices.
   Add one line per coupon. type "free" = free coupon, type "sale" = discounted price (price shown).
   start/end = dates (YYYY-MM-DD, inclusive) the coupon is shown; expired or future coupons are hidden.
   maxClicks (free only) = after this many clicks (all visitors together) the free coupon disappears.
   Clicks are counted in Firestore (project "Diverse", ID bier-pong-challenge, collection coupon_clicks). */
var EFT_COUPONS = [
  {type: "free", course: "Azure Data Fundamentals (DP-900)", slug: "azure-data-fundamentals-dp-900-exams-fast-track-2026", ref: "50916D91FB9BAC5AFF8D", code: "BAB76FA330B77F5CFCBC", start: "2026-12-11", end: "2026-12-15", maxClicks: 3},
  {type: "sale", course: "Azure Data Fundamentals (DP-900)", slug: "azure-data-fundamentals-dp-900-exams-fast-track-2026", ref: "50916D91FB9BAC5AFF8D", code: "C30E615945C926BD03B9", price: "$12.99", start: "2026-12-11", end: "2027-01-09"}
];

(function () {
  var DB = "https://firestore.googleapis.com/v1/projects/bier-pong-challenge/databases/(default)/documents";
  var clicks = {}; // code -> clicks so far

  function today() {
    var d = new Date();
    return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
  }
  function fmt(iso) {
    var p = iso.split("-");
    return new Date(+p[0], +p[1] - 1, +p[2]).toLocaleDateString("en-US", {month: "short", day: "numeric"});
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return {"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]; });
  }
  function url(c) {
    return "https://www.udemy.com/course/" + encodeURIComponent(c.slug) + "/?couponCode=" + encodeURIComponent(c.code) +
      (c.ref ? "&referralCode=" + encodeURIComponent(c.ref) : "");
  }
  function left(c) { return c.maxClicks ? c.maxClicks - (clicks[c.code] || 0) : Infinity; }

  function withTimeout(p, ms) {
    return Promise.race([p, new Promise(function (_, rej) { setTimeout(function () { rej(new Error("timeout")); }, ms); })]);
  }
  function readClicks(code) {
    return withTimeout(fetch(DB + "/coupon_clicks/" + encodeURIComponent(code)), 4000).then(function (r) {
      if (r.status === 404) return 0;
      if (!r.ok) throw new Error("read " + r.status);
      return r.json().then(function (d) { return +d.fields.clicks.integerValue; });
    });
  }
  function addClick(code) {
    var body = {writes: [{transform: {
      document: "projects/bier-pong-challenge/databases/(default)/documents/coupon_clicks/" + code,
      fieldTransforms: [{fieldPath: "clicks", increment: {integerValue: "1"}}]
    }}]};
    return withTimeout(fetch(DB + ":commit", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify(body)}), 5000)
      .then(function (r) {
        if (!r.ok) throw new Error("write " + r.status);
        return r.json();
      })
      .then(function (d) { return +d.writeResults[0].transformResults[0].integerValue; });
  }

  function css() {
    if (document.getElementById("eft-ft-css")) return;
    var st = document.createElement("style");
    st.id = "eft-ft-css";
    st.textContent =
      ".free-today{max-width:1000px;margin:0 auto 26px;padding:0 24px}" +
      ".free-today-in{border:2px solid var(--gold);border-radius:14px;background:var(--paper-2);padding:20px 22px}" +
      ".free-today .ft-head{display:flex;align-items:center;gap:10px;margin:0 0 12px;font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:20px}" +
      ".free-today .ft-badge{background:var(--gold);color:#fff;font-size:12px;letter-spacing:.06em;text-transform:uppercase;padding:3px 9px;border-radius:20px}" +
      ".free-today .ft-item{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;padding:12px 0;border-top:1px solid var(--rule)}" +
      ".free-today .ft-head+.ft-item{border-top:0}" +
      ".free-today .ft-name{font-family:'Space Grotesk',sans-serif;font-weight:600;font-size:17px}" +
      ".free-today .ft-meta{font-size:15px;color:var(--ink-soft)}" +
      ".free-today .ft-note{font-size:15px;margin:0 0 10px;color:var(--ink-soft)}" +
      ".free-today .btn{margin:0}";
    document.head.appendChild(st);
  }

  function item(c) {
    var meta, label;
    if (c.type === "sale") {
      meta = "Only " + c.price + " with this coupon · valid until " + fmt(c.end);
      label = "Get it for " + c.price + " →";
    } else {
      var n = left(c);
      meta = "Valid until " + fmt(c.end) + (n !== Infinity ? " · only " + n + " free " + (n === 1 ? "spot" : "spots") + " left" : "");
      label = "Get it free →";
    }
    return '<div class="ft-item"><div><div class="ft-name">' + esc(c.course) + '</div><div class="ft-meta">' + esc(meta) +
      '</div></div><a class="btn" href="' + esc(url(c)) + '" target="_blank" rel="noopener" data-ft-code="' + esc(c.code) + '">' + esc(label) + '</a></div>';
  }

  var boxes, active, note = "";

  function draw() {
    var free = active.filter(function (c) { return c.type !== "sale" && left(c) > 0; });
    var sale = active.filter(function (c) { return c.type === "sale"; });
    var html = "";
    if (free.length || sale.length || note) {
      html = '<div class="free-today-in">';
      if (note) html += '<p class="ft-note">' + esc(note) + "</p>";
      if (free.length) html += '<p class="ft-head"><span class="ft-badge">Free</span>Full practice exam course free on Udemy today</p>' + free.map(item).join("");
      if (sale.length) html += '<p class="ft-head"' + (free.length ? ' style="margin-top:18px"' : "") + '><span class="ft-badge">Sale</span>Practice exam courses at the lowest price</p>' + sale.map(item).join("");
      html += "</div>";
    }
    for (var i = 0; i < boxes.length; i++) {
      if (html && boxes[i].className.indexOf("free-today") < 0) boxes[i].className += " free-today";
      boxes[i].innerHTML = html;
      boxes[i].style.display = html ? "" : "none";
    }
  }

  function onClick(e) {
    var a = e.target.closest && e.target.closest("a[data-ft-code]");
    if (!a) return;
    var c = active.filter(function (x) { return x.code === a.getAttribute("data-ft-code"); })[0];
    if (!c || !c.maxClicks) return; // sale or unlimited: normal link
    e.preventDefault();
    var w = window.open("about:blank", "_blank"); // open now, so popup blockers allow it
    if (w) w.opener = null;
    addClick(c.code).then(function (n) {
      clicks[c.code] = n;
      if (n <= c.maxClicks) {
        if (w) w.location.href = url(c); else location.href = url(c);
        draw();
      } else {
        if (w) w.close();
        note = "Sorry, the free spots for " + c.course + " are gone. You can still get it at the sale price below.";
        draw();
      }
    }).catch(function () {
      // counter not reachable: let the visitor through rather than break the link
      if (w) w.location.href = url(c); else location.href = url(c);
    });
  }

  function render() {
    boxes = document.querySelectorAll("[data-free-today]");
    if (!boxes.length) return;
    var t = today();
    active = EFT_COUPONS.filter(function (c) { return c.start <= t && t <= c.end; });
    if (!active.length) return;
    css();
    var limited = active.filter(function (c) { return c.maxClicks; });
    Promise.all(limited.map(function (c) {
      return readClicks(c.code).then(function (n) { clicks[c.code] = n; })
        .catch(function () { clicks[c.code] = c.maxClicks; }); // unknown count: hide the free coupon
    })).then(function () {
      draw();
      document.addEventListener("click", onClick);
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", render);
  else render();
})();
