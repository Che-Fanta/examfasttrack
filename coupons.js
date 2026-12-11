/* ExamFastTrack — "Free today" Udemy coupons + sale prices.
   Add one line per coupon. type "free" = free coupon, type "sale" = discounted price (price shown). start/end = dates (YYYY-MM-DD, inclusive) the coupon is shown.
   Expired or future coupons are hidden automatically; with none active the box disappears. */
var EFT_COUPONS = [
  {type: "free", course: "Azure Data Fundamentals (DP-900)", slug: "azure-data-fundamentals-dp-900-exams-fast-track-2026", ref: "50916D91FB9BAC5AFF8D", code: "BAB76FA330B77F5CFCBC", start: "2026-12-11", end: "2026-12-15", seats: 10},
  {type: "sale", course: "Azure Data Fundamentals (DP-900)", slug: "azure-data-fundamentals-dp-900-exams-fast-track-2026", ref: "50916D91FB9BAC5AFF8D", code: "C30E615945C926BD03B9", price: "$12.99", start: "2026-12-11", end: "2027-01-09"}
];

(function () {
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
  function render() {
    var boxes = document.querySelectorAll("[data-free-today]");
    if (!boxes.length) return;
    var t = today();
    var active = EFT_COUPONS.filter(function (c) { return c.start <= t && t <= c.end; });
    if (!active.length) return;
    if (!document.getElementById("eft-ft-css")) {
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
        ".free-today .btn{margin:0}";
      document.head.appendChild(st);
    }
    function item(c) {
      var url = "https://www.udemy.com/course/" + encodeURIComponent(c.slug) + "/?couponCode=" + encodeURIComponent(c.code) +
        (c.ref ? "&referralCode=" + encodeURIComponent(c.ref) : "");
      var meta = c.type === "sale"
        ? "Only " + c.price + " with this coupon · valid until " + fmt(c.end)
        : "Valid until " + fmt(c.end) + (c.seats ? " · only " + c.seats + " free seats, first come first served" : "");
      var label = c.type === "sale" ? "Get it for " + c.price + " →" : "Get it free →";
      return '<div class="ft-item"><div><div class="ft-name">' + esc(c.course) + '</div><div class="ft-meta">' + esc(meta) +
        '</div></div><a class="btn" href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(label) + '</a></div>';
    }
    var free = active.filter(function (c) { return c.type !== "sale"; });
    var sale = active.filter(function (c) { return c.type === "sale"; });
    var html = '<div class="free-today-in">';
    if (free.length) html += '<p class="ft-head"><span class="ft-badge">Free</span>Full practice exam course free on Udemy today</p>' + free.map(item).join("");
    if (sale.length) html += '<p class="ft-head"' + (free.length ? ' style="margin-top:18px"' : '') + '><span class="ft-badge">Sale</span>Practice exam courses at the lowest price</p>' + sale.map(item).join("");
    html += "</div>";
    for (var i = 0; i < boxes.length; i++) {
      boxes[i].className += " free-today";
      boxes[i].innerHTML = html;
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", render);
  else render();
})();
