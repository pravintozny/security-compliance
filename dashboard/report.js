// Report component: summary calculation + HTML/Markdown rendering.
// Works in the browser (window.ControlReport) and Node (module.exports).
(function (root) {
  "use strict";
  var STATUS_LABEL = { "implemented": "Implemented", "partial": "Partial", "not-implemented": "Not implemented", "not-applicable": "Not applicable" };
  var SEVERITY_ORDER = { critical: 0, high: 1, medium: 2, low: 3 };
  var STALE_DAYS = 90;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function summarize(controls, now) {
    var today = now ? new Date(now) : new Date();
    var counts = { "implemented": 0, "partial": 0, "not-implemented": 0, "not-applicable": 0 };
    var byFramework = {};
    var stale = [];
    controls.forEach(function (c) {
      counts[c.status] = (counts[c.status] || 0) + 1;
      var f = byFramework[c.framework] || (byFramework[c.framework] = { total: 0, implemented: 0, partial: 0 });
      if (c.status !== "not-applicable") {
        f.total++;
        if (c.status === "implemented") f.implemented++;
        if (c.status === "partial") f.partial++;
      }
      var age = (today - new Date(c.lastReviewed)) / 86400000;
      if (c.status !== "not-applicable" && age > STALE_DAYS) stale.push(c);
    });
    var applicable = controls.length - counts["not-applicable"];
    // Partial controls count as half credit.
    var score = applicable ? Math.round(((counts.implemented + counts.partial * 0.5) / applicable) * 100) : 0;
    var gaps = controls.filter(function (c) { return c.status === "not-implemented" || c.status === "partial"; })
      .sort(function (a, b) { return SEVERITY_ORDER[a.severity] - SEVERITY_ORDER[b.severity] || a.id.localeCompare(b.id); });
    return { total: controls.length, applicable: applicable, counts: counts, score: score, byFramework: byFramework, gaps: gaps, stale: stale };
  }

  function toMarkdown(controls, now) {
    var s = summarize(controls, now);
    var d = (now ? new Date(now) : new Date()).toISOString().slice(0, 10);
    var cell = function (v) { return String(v == null ? "" : v).replace(/\|/g, "\\|").replace(/\r?\n/g, " "); };
    var out = ["# Security Control Report", "", "Generated: " + d, "",
      "- Compliance score: **" + s.score + "%** (" + s.applicable + " applicable of " + s.total + " controls)",
      "- Implemented: " + s.counts.implemented + " | Partial: " + s.counts.partial + " | Not implemented: " + s.counts["not-implemented"] + " | N/A: " + s.counts["not-applicable"],
      "", "## By framework", "", "| Framework | Implemented | Partial | Applicable |", "|---|---|---|---|"];
    Object.keys(s.byFramework).sort().forEach(function (k) {
      var f = s.byFramework[k];
      out.push("| " + cell(k) + " | " + f.implemented + " | " + f.partial + " | " + f.total + " |");
    });
    out.push("", "## Open gaps (by severity)", "");
    if (!s.gaps.length) out.push("None.");
    else {
      out.push("| ID | Control | Severity | Status | Owner |", "|---|---|---|---|---|");
      s.gaps.forEach(function (c) {
        out.push("| " + cell(c.id) + " | " + cell(c.name) + " | " + cell(c.severity) + " | " + cell(STATUS_LABEL[c.status]) + " | " + cell(c.owner) + " |");
      });
    }
    out.push("", "## Stale reviews (>" + STALE_DAYS + " days)", "");
    if (!s.stale.length) out.push("None.");
    else s.stale.forEach(function (c) { out.push("- " + cell(c.id) + " " + cell(c.name) + " (last reviewed " + cell(c.lastReviewed) + ")"); });
    return out.join("\n") + "\n";
  }

  function toHtml(controls, now) {
    var s = summarize(controls, now);
    var h = '<article class="report"><h2>Security Control Report</h2>' +
      '<p>Compliance score <strong>' + s.score + '%</strong> &middot; ' + s.applicable + ' applicable of ' + s.total + ' controls</p>' +
      '<h3>By framework</h3><table><thead><tr><th>Framework</th><th>Implemented</th><th>Partial</th><th>Applicable</th></tr></thead><tbody>';
    Object.keys(s.byFramework).sort().forEach(function (k) {
      var f = s.byFramework[k];
      h += "<tr><td>" + esc(k) + "</td><td>" + f.implemented + "</td><td>" + f.partial + "</td><td>" + f.total + "</td></tr>";
    });
    h += "</tbody></table><h3>Open gaps</h3>";
    if (!s.gaps.length) h += "<p>None.</p>";
    else {
      h += "<table><thead><tr><th>ID</th><th>Control</th><th>Severity</th><th>Status</th><th>Owner</th></tr></thead><tbody>";
      s.gaps.forEach(function (c) {
        h += "<tr><td>" + esc(c.id) + "</td><td>" + esc(c.name) + "</td><td>" + esc(c.severity) + "</td><td>" + esc(STATUS_LABEL[c.status]) + "</td><td>" + esc(c.owner) + "</td></tr>";
      });
      h += "</tbody></table>";
    }
    h += "<h3>Stale reviews (&gt;" + STALE_DAYS + " days)</h3>";
    if (!s.stale.length) h += "<p>None.</p>";
    else h += "<ul>" + s.stale.map(function (c) { return "<li>" + esc(c.id) + " " + esc(c.name) + " (last reviewed " + esc(c.lastReviewed) + ")</li>"; }).join("") + "</ul>";
    return h + "</article>";
  }

  function render(container, controls, now) { container.innerHTML = toHtml(controls, now); }

  var api = { summarize: summarize, toMarkdown: toMarkdown, toHtml: toHtml, render: render, STATUS_LABEL: STATUS_LABEL, esc: esc };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.ControlReport = api;
})(typeof window !== "undefined" ? window : this);
