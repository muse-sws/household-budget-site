// dashboard.js — fills the Hearth Ledger dashboard: the month's totals,
// the spending donut, the budget watch list, recent transactions, the
// quick-add form and the savings snapshot.
(function () {
  'use strict';
  var H = window.Hearth;

  function renderStats() {
    var income = H.incomeTotal(), spent = H.spendingTotal(), saved = H.savedTotal();
    document.getElementById('stat-income').textContent = H.money(income, 0);
    document.getElementById('stat-spent').textContent = H.money(spent, 0);
    document.getElementById('stat-saved').textContent = H.money(saved, 0);
    document.getElementById('stat-left').textContent = H.money(income - spent - saved, 0);
    document.getElementById('stat-left-sub').textContent =
      'of ' + H.money(income, 0) + ' in · ' + H.state.transactions.length + ' transactions';
  }

  function renderDonut() {
    var spent = H.spentByCategory();
    var slices = H.state.categories
      .filter(function (c) { return c.id !== 'savings'; })
      .map(function (c) { return { label: c.name, value: spent[c.id] || 0, color: c.color }; })
      .filter(function (s) { return s.value > 0; })
      .sort(function (a, b) { return b.value - a.value; });
    document.getElementById('donut').innerHTML = window.HearthCharts.donut(slices, 190, 34);
    var total = H.spendingTotal();
    document.getElementById('legend').innerHTML = slices.map(function (s) {
      return '<li><span class="dot" style="background:' + s.color + '"></span>' + H.esc(s.label) +
        '<span class="v">' + H.money(s.value, 0) + ' · ' + Math.round(s.value / total * 100) + '%</span></li>';
    }).join('');
    var top = slices[0];
    document.getElementById('donut-note').textContent = top ?
      top.label + ' is the biggest slice at ' + H.money(top.value, 0) + ' — mostly the rent and the weekly shop.' : '';
  }

  function renderWatch() {
    var spent = H.spentByCategory();
    var rows = H.state.categories
      .filter(function (c) { return c.id !== 'savings'; })
      .map(function (c) {
        return { cat: c, spent: spent[c.id] || 0, pct: (spent[c.id] || 0) / c.budget };
      })
      .sort(function (a, b) { return b.pct - a.pct; })
      .slice(0, 4);
    document.getElementById('watch').innerHTML = rows.map(function (r) {
      var cls = r.pct > 1 ? 'over' : (r.pct > 0.85 ? 'warn' : '');
      var flag = r.pct > 1 ? ' <span class="tag over">over budget</span>' :
        (r.pct > 0.85 ? ' <span class="tag warn">nearly there</span>' : '');
      return '<div class="bar-row"><span class="lbl">' + H.esc(r.cat.name) + flag + '</span>' +
        '<span class="bar"><i class="' + cls + '" style="width:' + Math.min(100, r.pct * 100).toFixed(0) + '%"></i></span>' +
        '<span class="amt">' + H.money(r.spent, 0) + ' / ' + H.money(r.cat.budget, 0) + '</span></div>';
    }).join('');
  }

  function renderRecent() {
    var rows = H.state.transactions.slice(0, 8).map(function (t) {
      var cat = t.category === 'income' ? 'Income' : (H.categoryById(t.category) || {}).name || t.category;
      var cls = t.amount > 0 ? 'pos' : '';
      return '<tr><td>' + H.shortDate(t.date) + '</td><td>' + H.esc(t.desc) +
        '<br><span class="sub">' + H.esc(t.merchant) + '</span></td><td>' + H.esc(cat) + '</td>' +
        '<td class="num ' + cls + '">' + (t.amount > 0 ? '+' : '') + H.money(t.amount) + '</td></tr>';
    }).join('');
    document.getElementById('recent').innerHTML = rows;
  }

  function renderGoals() {
    var totalSaved = H.state.goals.reduce(function (s, g) { return s + g.saved; }, 0);
    var totalTarget = H.state.goals.reduce(function (s, g) { return s + g.target; }, 0);
    document.getElementById('goals-snapshot').innerHTML =
      '<div class="bar-row"><span class="lbl">All goals</span>' +
      '<span class="bar"><i style="width:' + Math.round(totalSaved / totalTarget * 100) + '%"></i></span>' +
      '<span class="amt">' + H.money(totalSaved, 0) + ' / ' + H.money(totalTarget, 0) + '</span></div>' +
      H.state.goals.map(function (g) {
        var pct = Math.round(g.saved / g.target * 100);
        return '<div class="bar-row"><span class="lbl">' + H.esc(g.name) + '</span>' +
          '<span class="bar"><i style="width:' + pct + '%"></i></span>' +
          '<span class="amt">' + pct + '%</span></div>';
      }).join('');
  }

  function renderAdvice() {
    var spent = H.spentByCategory();
    var over = H.state.categories.filter(function (c) {
      return c.id !== 'savings' && (spent[c.id] || 0) > c.budget;
    });
    var left = H.incomeTotal() - H.spendingTotal() - H.savedTotal();
    var html = '';
    if (over.length) {
      var detail = over.map(function (c) {
        return H.esc(c.name) + ' ran ' + H.money((spent[c.id] || 0) - c.budget, 0) +
          ' past its ' + H.money(c.budget, 0) + ' budget';
      }).join('; ');
      html += '<div class="callout red"><p><b>' + over.map(function (c) { return H.esc(c.name); }).join(' and ') +
        (over.length > 1 ? ' are' : ' is') + ' over budget.</b> ' + detail +
        '. Worth a look before the month ends — small top-ups, not big shops, should carry the last five days.</p></div>';
    }
    html += '<div class="callout green"><p><b>' + H.money(left, 0) + ' is still unspent.</b> ' +
      'At the usual pace that covers the rest of November with room to move another $200 into the ' +
      'emergency fund — see <a href="goals.html">Goals</a>.</p></div>';
    document.getElementById('advice').innerHTML = html;
  }

  function fillCategorySelect() {
    var sel = document.getElementById('qa-category');
    var opts = '<option value="income">Income</option>' + H.state.categories.map(function (c) {
      return '<option value="' + c.id + '">' + H.esc(c.name) + '</option>';
    }).join('');
    sel.innerHTML = opts;
  }

  document.getElementById('quick-add').addEventListener('submit', function (ev) {
    ev.preventDefault();
    var amount = parseFloat(document.getElementById('qa-amount').value);
    if (!isFinite(amount) || amount === 0) {
      document.getElementById('qa-note').textContent = 'Enter an amount other than zero.';
      return;
    }
    var tx = {
      date: document.getElementById('qa-date').value,
      desc: document.getElementById('qa-desc').value.trim(),
      merchant: document.getElementById('qa-merchant').value.trim(),
      category: document.getElementById('qa-category').value,
      amount: Math.round(amount * 100) / 100
    };
    H.addTransaction(tx);
    document.getElementById('qa-note').textContent = 'Added: ' + tx.desc + ' (' + H.money(tx.amount) + ').';
    ev.target.reset();
    document.getElementById('qa-date').value = '2026-11-25';
    fillCategorySelect();
    renderAll();
  });

  document.getElementById('reset-demo').addEventListener('click', function () {
    H.resetState();
    document.getElementById('qa-note').textContent = 'Sample data restored.';
    fillCategorySelect();
    renderAll();
  });

  function renderAll() {
    renderStats();
    renderDonut();
    renderWatch();
    renderRecent();
    renderGoals();
    renderAdvice();
  }

  document.getElementById('month-tag').textContent = H.state.monthLabel;
  fillCategorySelect();
  renderAll();
})();
