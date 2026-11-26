// reports.js — the Reports page: six-month averages, the income-vs-spending
// trend chart, November by category, computed insights and the biggest
// single costs.
(function () {
  'use strict';
  var H = window.Hearth;

  function renderAverages() {
    var hist = H.state.history;
    var avgIn = hist.reduce(function (s, m) { return s + m.income; }, 0) / hist.length;
    var avgOut = hist.reduce(function (s, m) { return s + m.spent; }, 0) / hist.length;
    document.getElementById('avg-income').textContent = H.money(avgIn, 0);
    document.getElementById('avg-spent').textContent = H.money(avgOut, 0);
    document.getElementById('avg-saved').textContent = H.money(avgIn - avgOut, 0);
    document.getElementById('save-rate').textContent = Math.round((avgIn - avgOut) / avgIn * 100) + '%';
  }

  function renderTrend() {
    var rows = H.state.history.map(function (m) {
      return { label: m.month, income: m.income, spent: m.spent };
    });
    document.getElementById('trend').innerHTML =
      window.HearthCharts.trendBars(rows, 960, 300);
  }

  function renderByCategory() {
    var spent = H.spentByCategory();
    var rows = H.state.categories
      .filter(function (c) { return c.id !== 'savings'; })
      .map(function (c) { return { cat: c, spent: spent[c.id] || 0 }; })
      .sort(function (a, b) { return b.spent - a.spent; });
    var total = H.spendingTotal();
    document.getElementById('by-category').innerHTML = rows.map(function (r) {
      var pct = total ? r.spent / total : 0;
      return '<div class="bar-row"><span class="lbl">' + H.esc(r.cat.name) + '</span>' +
        '<span class="bar"><i style="width:' + Math.round(pct * 100) + '%"></i></span>' +
        '<span class="amt">' + H.money(r.spent, 0) + ' · ' + Math.round(pct * 100) + '%</span></div>';
    }).join('');
  }

  function renderInsights() {
    var hist = H.state.history;
    var nov = hist[hist.length - 1];
    var oct = hist[hist.length - 2];
    var spent = H.spentByCategory();
    var top = H.state.categories
      .filter(function (c) { return c.id !== 'savings'; })
      .map(function (c) { return { cat: c, spent: spent[c.id] || 0 }; })
      .sort(function (a, b) { return b.spent - a.spent; })[0];
    var avgSpent = hist.slice(0, -1).reduce(function (s, m) { return s + m.spent; }, 0) / (hist.length - 1);
    var over = H.state.categories.filter(function (c) { return c.id !== 'savings' && (spent[c.id] || 0) > c.budget; });
    var html = '<div class="callout"><p><b>' + H.esc(top.cat.name) + ' is November\u2019s biggest cost</b> at ' +
      H.money(top.spent, 0) + ' — that is the rent and the weekly shops doing what they always do.</p></div>';
    html += '<div class="callout"><p><b>November is running below the usual pace.</b> Spending so far is ' +
      H.money(nov.spent, 0) + ' against a five-month average of ' + H.money(avgSpent, 0) +
      ' — but five days remain, and October finished at ' + H.money(oct.spent, 0) + '.</p></div>';
    if (over.length) {
      html += '<div class="callout red"><p><b>Watch ' + over.map(function (c) { return H.esc(c.name); }).join(' and ') +
        '.</b> ' + (over.length > 1 ? 'They are' : 'It is') + ' the only categor' +
        (over.length > 1 ? 'ies' : 'y') + ' over budget with days still to go.</p></div>';
    }
    var kept = H.incomeTotal() - H.spendingTotal();
    var rate = Math.round(kept / H.incomeTotal() * 100);
    html += '<div class="callout green"><p><b>The household kept ' + rate + '% of its income in November</b> ' +
      '(spending plus the ' + H.money(H.savedTotal(), 0) + ' moved to savings) — above the 20% the family aims for.</p></div>';
    document.getElementById('insights').innerHTML = html;
  }

  function renderBiggest() {
    var rows = H.state.transactions
      .filter(function (t) { return t.amount < 0 && t.category !== 'savings'; })
      .sort(function (a, b) { return a.amount - b.amount; })
      .slice(0, 6);
    document.getElementById('biggest').innerHTML = rows.map(function (t) {
      var cat = (H.categoryById(t.category) || {}).name || t.category;
      return '<tr><td>' + H.shortDate(t.date) + '</td><td>' + H.esc(t.desc) +
        '<br><span class="sub">' + H.esc(t.merchant) + '</span></td><td>' + H.esc(cat) + '</td>' +
        '<td class="num">' + H.money(t.amount) + '</td></tr>';
    }).join('');
  }

  renderAverages();
  renderTrend();
  renderByCategory();
  renderInsights();
  renderBiggest();
})();
