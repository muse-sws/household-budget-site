// charts.js — small SVG chart builders for Hearth Ledger: a donut for
// spending by category and grouped bars for the monthly trend. No library,
// no network: plain strings of SVG the pages drop into the document.
(function () {
  'use strict';

  // A donut of values [{label, value, color}]; zero-value slices are skipped.
  function donut(slices, size, thickness) {
    var total = slices.reduce(function (s, x) { return s + x.value; }, 0);
    var cx = size / 2, cy = size / 2, r = size / 2 - thickness / 2;
    var out = '<svg viewBox="0 0 ' + size + ' ' + size + '" role="img" aria-label="Spending by category">';
    if (total <= 0) {
      out += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#dce8dd" stroke-width="' + thickness + '"/>';
    } else {
      var start = -Math.PI / 2;
      slices.forEach(function (x) {
        if (x.value <= 0) return;
        var frac = x.value / total;
        var end = start + frac * Math.PI * 2;
        var large = (end - start) > Math.PI ? 1 : 0;
        var x1 = cx + r * Math.cos(start), y1 = cy + r * Math.sin(start);
        var x2 = cx + r * Math.cos(end), y2 = cy + r * Math.sin(end);
        out += '<path d="M ' + x1.toFixed(2) + ' ' + y1.toFixed(2) + ' A ' + r + ' ' + r +
          ' 0 ' + large + ' 1 ' + x2.toFixed(2) + ' ' + y2.toFixed(2) + '" fill="none" stroke="' +
          x.color + '" stroke-width="' + thickness + '"><title>' + x.label + ': ' + x.value.toFixed(0) + '</title></path>';
        start = end;
      });
    }
    out += '</svg>';
    return out;
  }

  // Grouped bars: rows [{label, income, spent}], drawn to fit the box.
  function trendBars(rows, width, height) {
    var padL = 8, padB = 26, padT = 12;
    var max = 0;
    rows.forEach(function (r) { max = Math.max(max, r.income, r.spent); });
    max = Math.ceil(max / 1000) * 1000;
    var plotW = width - padL * 2, plotH = height - padT - padB;
    var groupW = plotW / rows.length, barW = Math.min(26, (groupW - 14) / 2);
    var out = '<svg viewBox="0 0 ' + width + ' ' + height + '" role="img" aria-label="Monthly income and spending">';
    for (var g = 0; g <= 4; g++) {
      var y = padT + plotH - (plotH * g / 4);
      out += '<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (width - padL) + '" y2="' + y.toFixed(1) +
        '" stroke="#e7e0d2" stroke-width="1"/>';
    }
    rows.forEach(function (r, i) {
      var gx = padL + i * groupW + groupW / 2;
      var hInc = plotH * r.income / max, hSp = plotH * r.spent / max;
      out += '<rect x="' + (gx - barW - 2).toFixed(1) + '" y="' + (padT + plotH - hInc).toFixed(1) +
        '" width="' + barW + '" height="' + hInc.toFixed(1) + '" rx="3" fill="#1e4d3a"><title>' +
        r.label + ' income $' + r.income.toLocaleString('en-US') + '</title></rect>';
      out += '<rect x="' + (gx + 2).toFixed(1) + '" y="' + (padT + plotH - hSp).toFixed(1) +
        '" width="' + barW + '" height="' + hSp.toFixed(1) + '" rx="3" fill="#c96f3f"><title>' +
        r.label + ' spent $' + r.spent.toLocaleString('en-US') + '</title></rect>';
      out += '<text x="' + gx.toFixed(1) + '" y="' + (height - 8) + '" text-anchor="middle" font-size="12" fill="#5c665f">' + r.label + '</text>';
    });
    out += '</svg>';
    return out;
  }

  window.HearthCharts = { donut: donut, trendBars: trendBars };
})();
