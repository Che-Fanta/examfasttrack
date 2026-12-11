/* ExamFastTrack — "Free today" Udemy coupons + sale prices.
   Add one line per coupon. type "free" = free coupon, type "sale" = discounted price (price shown).
   start/end = dates (YYYY-MM-DD, inclusive) the coupon is shown; expired or future coupons are hidden.
   maxClicks (free only) = after this many clicks (all visitors together) the free coupon disappears.
   Clicks are counted in Firestore (project "Diverse", ID bier-pong-challenge, collection coupon_clicks). */
var EFT_COUPONS = [
  // Free coupons: Udemy codes valid 30 days (created Dec 11, shown until Jan 9). Shown: always 3 at once (MAX_FREE), at least 1 Scrum course, rotating daily; used-up ones are replaced.
  {type: "free", course: "Azure Data Fundamentals (DP-900)", slug: "azure-data-fundamentals-dp-900-exams-fast-track-2026", ref: "50916D91FB9BAC5AFF8D", code: "BAB76FA330B77F5CFCBC", start: "2026-12-11", end: "2027-01-09", maxClicks: 3},
  {type: "free", course: "Databricks Generative AI Engineer Associate", slug: "databricks-genai-engineer-associate-exams-fast-track-2026", ref: "408ABC7B42F54B26AF50", code: "FA53F00BBEFF1C3108AF", start: "2026-12-11", end: "2027-01-09", maxClicks: 3},
  {type: "free", course: "Claude Certified Architect Professional (CCAR-P)", slug: "claude-certified-architect-cca-p-exams-fast-track-2026", ref: "B3D290092BEDBFD76767", code: "E4988023CF806E49E3C2", start: "2026-12-11", end: "2027-01-09", maxClicks: 3},
  {type: "free", course: "Claude Certified Developer (CCDV-F)", slug: "claude-certified-developer-ccdv-f-exams-fast-track-2026", ref: "652AE6F229F0620DD7C9", code: "532FFEE840F30543BF5A", start: "2026-12-11", end: "2027-01-09", maxClicks: 3},
  {type: "free", course: "Claude Certified Architect Foundations (CCA-F)", slug: "claude-certified-architect-foundations-exams-fast-track", ref: "66EF7DA8DF51D6FBEEFE", code: "C58914BE140705560022", start: "2026-12-11", end: "2027-01-09", maxClicks: 3},
  {type: "free", course: "Databricks Data Analyst Associate", slug: "databricks-data-analyst-associate-exams-fast-track-2026", ref: "8A4DE03472EAE8F4C6F8", code: "D9DAE2D913C97101E8D7", start: "2026-12-11", end: "2027-01-09", maxClicks: 3},
  {type: "free", course: "AWS Solutions Architect Associate (SAA-C03)", slug: "aws-solutions-architect-associate-practice-exams-2026-b", ref: "D81E6CBB2F68E73C5DAE", code: "802FBEBC077E1833C9D9", start: "2026-12-11", end: "2027-01-09", maxClicks: 3},
  {type: "free", course: "Databricks Data Engineer Associate", slug: "databricks-data-engineer-associate-exams-fast-track-2026", ref: "79295A7562660F2928FA", code: "684CB83969F454CB0014", start: "2026-12-11", end: "2027-01-09", maxClicks: 3},
  {type: "free", course: "AWS AI Practitioner (AIF-C01)", slug: "aws-aif-c01-practice-exams-fast-track-2026", ref: "AB8A74A692FFCB6589DF", code: "2559348D0A7E8C90BE81", start: "2026-12-11", end: "2027-01-09", maxClicks: 3},
  {type: "free", course: "Professional Scrum Master II (PSM II)", slug: "psm-ii-practice-exams-fast-track-to-psm-2", ref: "59B275819F68006E8840", code: "EEA100AB3BE0CE4A10B5", start: "2026-12-11", end: "2027-01-09", maxClicks: 3},
  {type: "free", course: "Professional Scrum Master I (PSM I)", slug: "psm-i-practice-exams-fast-track-to-psm-1", ref: "9FC3D477BAE15D57006E", code: "EDB6EF07DC413033B60B", start: "2026-12-11", end: "2027-01-09", maxClicks: 3},
  {type: "free", course: "Professional Agile Leadership (PAL I)", slug: "pal-i-practice-exams-fast-track-to-pal-i", ref: "A3199CBDB3B666BFF0C3", code: "5C259800D735B3AAE9B3", start: "2026-12-11", end: "2027-01-09", maxClicks: 3},
  {type: "free", course: "Professional Scrum Product Owner II (PSPO II)", slug: "pspo-ii-practice-exams-fast-track-to-success-pspo-2", ref: "0EFBD74E3045F72FED46", code: "A4CCC7A66F6CCFE21604", start: "2026-12-11", end: "2027-01-09", maxClicks: 3},
  {type: "free", course: "Professional Scrum Product Owner I (PSPO I)", slug: "pspo-i-practice-exams-fast-track-to-success-pspo-1", ref: "CCDE4D8E151528A2276D", code: "239C7621C2FF8B67C6C2", start: "2026-12-11", end: "2027-01-09", maxClicks: 3},
  // Sale coupons ($12.99), valid 31 days from Dec 11.
  {type: "sale", course: "Azure Data Fundamentals (DP-900)", short: "DP-900", slug: "azure-data-fundamentals-dp-900-exams-fast-track-2026", ref: "50916D91FB9BAC5AFF8D", code: "C30E615945C926BD03B9", price: "$12.99", start: "2026-12-11", end: "2027-01-09"},
  {type: "sale", course: "Databricks Generative AI Engineer Associate", short: "Databricks GenAI", slug: "databricks-genai-engineer-associate-exams-fast-track-2026", ref: "408ABC7B42F54B26AF50", code: "BD9F962DDA791D151750", price: "$12.99", start: "2026-12-11", end: "2027-01-09"},
  {type: "sale", course: "Claude Certified Architect Professional (CCAR-P)", short: "Claude CCAR-P", slug: "claude-certified-architect-cca-p-exams-fast-track-2026", ref: "B3D290092BEDBFD76767", code: "54F48B84D0F671BCB565", price: "$12.99", start: "2026-12-11", end: "2027-01-09"},
  {type: "sale", course: "Claude Certified Developer (CCDV-F)", short: "Claude CCDV-F", slug: "claude-certified-developer-ccdv-f-exams-fast-track-2026", ref: "652AE6F229F0620DD7C9", code: "9B434A1F2BF134FCCB6F", price: "$12.99", start: "2026-12-11", end: "2027-01-09"},
  {type: "sale", course: "Claude Certified Architect Foundations (CCA-F)", short: "Claude CCA-F", slug: "claude-certified-architect-foundations-exams-fast-track", ref: "66EF7DA8DF51D6FBEEFE", code: "B06BF28ECB09C85FD15D", price: "$12.99", start: "2026-12-11", end: "2027-01-09"},
  {type: "sale", course: "Databricks Data Analyst Associate", short: "Databricks DAA", slug: "databricks-data-analyst-associate-exams-fast-track-2026", ref: "8A4DE03472EAE8F4C6F8", code: "61DD714BDCE9313FDC14", price: "$12.99", start: "2026-12-11", end: "2027-01-09"},
  {type: "sale", course: "AWS Solutions Architect Associate (SAA-C03)", short: "AWS SAA-C03", slug: "aws-solutions-architect-associate-practice-exams-2026-b", ref: "D81E6CBB2F68E73C5DAE", code: "EC9EEB6DD1FFA7FA02E1", price: "$12.99", start: "2026-12-11", end: "2027-01-09"},
  {type: "sale", course: "Databricks Data Engineer Associate", short: "Databricks DEA", slug: "databricks-data-engineer-associate-exams-fast-track-2026", ref: "79295A7562660F2928FA", code: "FA6925F424628137BC86", price: "$12.99", start: "2026-12-11", end: "2027-01-09"},
  {type: "sale", course: "AWS AI Practitioner (AIF-C01)", short: "AWS AIF-C01", slug: "aws-aif-c01-practice-exams-fast-track-2026", ref: "AB8A74A692FFCB6589DF", code: "7663465B993DF766389E", price: "$12.99", start: "2026-12-11", end: "2027-01-09"},
  {type: "sale", course: "Professional Scrum Master II (PSM II)", short: "PSM II", slug: "psm-ii-practice-exams-fast-track-to-psm-2", ref: "59B275819F68006E8840", code: "8C478A5C47D959F1F2EA", price: "$12.99", start: "2026-12-11", end: "2027-01-09"},
  {type: "sale", course: "Professional Scrum Master I (PSM I)", short: "PSM I", slug: "psm-i-practice-exams-fast-track-to-psm-1", ref: "9FC3D477BAE15D57006E", code: "94CFC760E67B27D44793", price: "$12.99", start: "2026-12-11", end: "2027-01-09"},
  {type: "sale", course: "Professional Agile Leadership (PAL I)", short: "PAL I", slug: "pal-i-practice-exams-fast-track-to-pal-i", ref: "A3199CBDB3B666BFF0C3", code: "205FD552631B480843A7", price: "$12.99", start: "2026-12-11", end: "2027-01-09"},
  {type: "sale", course: "Professional Scrum Product Owner II (PSPO II)", short: "PSPO II", slug: "pspo-ii-practice-exams-fast-track-to-success-pspo-2", ref: "0EFBD74E3045F72FED46", code: "9AE6BF25CA505AA1BEE1", price: "$12.99", start: "2026-12-11", end: "2027-01-09"},
  {type: "sale", course: "Professional Scrum Product Owner I (PSPO I)", short: "PSPO I", slug: "pspo-i-practice-exams-fast-track-to-success-pspo-1", ref: "CCDE4D8E151528A2276D", code: "146A2CDA49FC37F1C8DC", price: "$12.99", start: "2026-12-11", end: "2027-01-09"}
];

(function () {
  var DB = "https://firestore.googleapis.com/v1/projects/bier-pong-challenge/databases/(default)/documents";
  var clicks = {}; // code -> clicks so far
  var MAX_FREE = 3; // free coupons shown at the same time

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
  function isScrum(c) { return /Scrum|Agile Leadership/i.test(c.course); }
  function dayNo() { var d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); }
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
      ".free-today .btn{margin:0}" +
      ".free-today .ft-sale{display:flex;flex-wrap:wrap;gap:8px}" +
      ".free-today .ft-sale a{font-family:'Space Grotesk',sans-serif;font-size:14px;font-weight:600;text-decoration:none;padding:7px 13px;border:1px solid var(--gold);border-radius:20px;background:var(--paper);color:var(--ink)}" +
      ".free-today .ft-sale a:hover{background:var(--gold);color:#fff}";
    document.head.appendChild(st);
  }

  function item(c) {
    var meta, label;
    if (c.type === "sale") {
      meta = "Only " + c.price + " until " + fmt(c.end) + ", then full price";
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
    // MAX_FREE free coupons at once, at least one Scrum course; order rotates daily, used-up ones are replaced
    function rot(list, step) {
      var off = list.length ? (dayNo() * step) % list.length : 0;
      return list.slice(off).concat(list.slice(0, off)).filter(function (c) { return left(c) > 0; });
    }
    var all = active.filter(function (c) { return c.type !== "sale"; });
    var scrum = rot(all.filter(isScrum), 1);
    var other = rot(all.filter(function (c) { return !isScrum(c); }), MAX_FREE - 1);
    var free = scrum.slice(0, 1).concat(other, scrum.slice(1)).slice(0, MAX_FREE);
    var sale = active.filter(function (c) { return c.type === "sale"; });
    var html = "";
    if (free.length || sale.length || note) {
      html = '<div class="free-today-in">';
      if (note) html += '<p class="ft-note">' + esc(note) + "</p>";
      if (free.length) html += '<p class="ft-head"><span class="ft-badge">Free</span>Full practice exam course free on Udemy today</p>' + free.map(item).join("");
      if (sale.length) {
        var prices = sale.map(function (c) { return c.price; }).filter(function (p, i, a) { return a.indexOf(p) === i; });
        html += '<p class="ft-head"' + (free.length ? ' style="margin-top:18px"' : "") + '><span class="ft-badge">Sale</span>' +
          (prices.length === 1 ? "All practice exam courses for only " + esc(prices[0]) : "Practice exam courses at the lowest price") + "</p>" +
          '<p class="ft-meta" style="margin:0 0 10px">Sale ends ' + esc(fmt(sale[0].end)) + " — then back to full price</p>" +
          '<div class="ft-sale">' + sale.map(function (c) {
            return '<a href="' + esc(url(c)) + '" target="_blank" rel="noopener" title="' + esc(c.course) + '">' + esc(c.short || c.course) +
              (prices.length > 1 ? " · " + esc(c.price) : "") + "</a>";
          }).join("") + "</div>";
      }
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

  // All Udemy course links on the page (outside the box) get the active sale coupon; buttons also show the price.
  function promoteSales() {
    var links = document.querySelectorAll('a[href*="udemy.com/course/"]');
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      if (a.closest && a.closest("[data-free-today]")) continue;
      var m = a.getAttribute("href").match(/udemy\.com\/course\/([^\/?#]+)/);
      if (!m) continue;
      var c = active.filter(function (x) { return x.type === "sale" && x.slug === m[1]; })[0];
      if (!c) continue;
      a.setAttribute("href", url(c));
      if (/(^|\s)btn(\s|$)/.test(a.className) && a.getAttribute("data-ft-sale") !== "1") {
        a.setAttribute("data-ft-sale", "1");
        var txt = a.textContent.replace(/\s*→\s*$/, "");
        a.textContent = txt + " · only " + c.price + " until " + fmt(c.end) + " →";
        a.title = "Sale price with coupon until " + fmt(c.end) + ", then full price";
      }
    }
  }

  function render() {
    var t = today();
    active = EFT_COUPONS.filter(function (c) { return c.start <= t && t <= c.end; });
    if (!active.length) return;
    promoteSales();
    boxes = document.querySelectorAll("[data-free-today]");
    if (!boxes.length) return;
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
