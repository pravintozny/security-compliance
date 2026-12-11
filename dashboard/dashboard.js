(function () {
  "use strict";
  var R = window.ControlReport, controls = window.SECURITY_CONTROLS || [];
  var $ = function (id) { return document.getElementById(id); };
  var filters = { framework: "", status: "", severity: "" };

  function fillSelect(id, values) {
    var sel = $(id);
    values.forEach(function (v) { var o = document.createElement("option"); o.value = v; o.textContent = R.STATUS_LABEL[v] || v; sel.appendChild(o); });
  }
  function uniq(key) { return controls.map(function (c) { return c[key]; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).sort(); }

  function filtered() {
    return controls.filter(function (c) {
      return (!filters.framework || c.framework === filters.framework) &&
        (!filters.status || c.status === filters.status) &&
        (!filters.severity || c.severity === filters.severity);
    });
  }

  function draw() {
    var list = filtered(), s = R.summarize(list);
    $("score").textContent = s.score + "%";
    $("score-bar").style.width = s.score + "%";
    ["implemented", "partial", "not-implemented", "not-applicable"].forEach(function (k) { $("count-" + k).textContent = s.counts[k]; });
    $("rows").innerHTML = list.map(function (c) {
      return "<tr><td>" + R.esc(c.id) + "</td><td>" + R.esc(c.name) + "</td><td>" + R.esc(c.framework) + "</td><td>" + R.esc(c.family) +
        '</td><td><span class="pill sev-' + R.esc(c.severity) + '">' + R.esc(c.severity) + '</span></td><td><span class="pill st-' + R.esc(c.status) + '">' +
        R.esc(R.STATUS_LABEL[c.status]) + "</span></td><td>" + R.esc(c.owner) + "</td><td>" + R.esc(c.lastReviewed) + "</td></tr>";
    }).join("") || '<tr><td colspan="8">No controls match the filters.</td></tr>';
    R.render($("report"), list);
  }

  fillSelect("f-framework", uniq("framework"));
  fillSelect("f-status", ["implemented", "partial", "not-implemented", "not-applicable"]);
  fillSelect("f-severity", ["critical", "high", "medium", "low"]);
  [["f-framework", "framework"], ["f-status", "status"], ["f-severity", "severity"]].forEach(function (p) {
    $(p[0]).addEventListener("change", function (e) { filters[p[1]] = e.target.value; draw(); });
  });
  $("download-md").addEventListener("click", function () {
    var url = URL.createObjectURL(new Blob([R.toMarkdown(filtered())], { type: "text/markdown" }));
    var a = document.createElement("a"); a.href = url; a.download = "security-control-report.md"; a.click(); URL.revokeObjectURL(url);
  });
  $("print").addEventListener("click", function () { window.print(); });
  draw();
})();
