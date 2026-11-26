// transactions.js — the Transactions page: totals, the filterable table,
// adding a transaction and deleting one.
(function () {
  'use strict';
  var H = window.Hearth;

  function fillSelects() {
    var opts = '<option value="all">All categories</option><option value="income">Income</option>' +
      H.state.categories.map(function (c) {
        return '<option value="' + c.id + '">' + H.esc(c.name) + '</option>';
      }).join('');
    document.getElementById('filter-cat').innerHTML = opts;
    document.getElementById('f-category').innerHTML =
      '<option value="income">Income</option>' + H.state.categories.map(function (c) {
        return '<option value="' + c.id + '">' + H.esc(c.name) + '</option>';
      }).join('');
  }

  function filtered() {
    var cat = document.getElementById('filter-cat').value;
    var q = document.getElementById('filter-text').value.trim().toLowerCase();
    var kind = document.getElementById('filter-kind').value;
    return H.state.transactions.filter(function (t) {
      if (cat !== 'all' && t.category !== cat) return false;
      if (kind === 'in' && t.amount <= 0) return false;
      if (kind === 'out' && t.amount > 0) return false;
      if (q && (t.desc + ' ' + t.merchant).toLowerCase().indexOf(q) === -1) return false;
      return true;
    });
  }

  function renderTotals() {
    var all = H.state.transactions;
    var inn = 0, out = 0;
    all.forEach(function (t) { if (t.amount > 0) inn += t.amount; else out += -t.amount; });
    document.getElementById('count').textContent = String(all.length);
    document.getElementById('total-in').textContent = H.money(inn, 0);
    document.getElementById('total-out').textContent = H.money(out, 0);
    document.getElementById('balance').textContent = H.money(inn - out, 0);
  }

  function renderRows() {
    var list = filtered();
    document.getElementById('rows').innerHTML = list.map(function (t) {
      var cat = t.category === 'income' ? 'Income' : (H.categoryById(t.category) || {}).name || t.category;
      var cls = t.amount > 0 ? 'pos' : '';
      return '<tr><td>' + H.shortDate(t.date) + '</td><td>' + H.esc(t.desc) +
        '<br><span class="sub">' + H.esc(t.merchant) + '</span></td><td><span class="tag">' + H.esc(cat) + '</span></td>' +
        '<td class="num ' + cls + '">' + (t.amount > 0 ? '+' : '') + H.money(t.amount) + '</td>' +
        '<td class="num"><button class="small danger" type="button" data-del="' + t.id + '">Delete</button></td></tr>';
    }).join('') || '<tr><td colspan="5">Nothing matches those filters.</td></tr>';
    document.getElementById('shown-note').textContent =
      'Showing ' + list.length + ' of ' + H.state.transactions.length + ' transactions.';
  }

  document.getElementById('rows').addEventListener('click', function (ev) {
    var id = ev.target.getAttribute && ev.target.getAttribute('data-del');
    if (!id) return;
    H.deleteTransaction(id);
    renderTotals();
    renderRows();
  });

  ['filter-cat', 'filter-text', 'filter-kind'].forEach(function (id) {
    document.getElementById(id).addEventListener('input', renderRows);
  });

  document.getElementById('add-form').addEventListener('submit', function (ev) {
    ev.preventDefault();
    var amount = parseFloat(document.getElementById('f-amount').value);
    if (!isFinite(amount) || amount === 0) {
      document.getElementById('form-note').textContent = 'Enter an amount other than zero.';
      return;
    }
    var tx = {
      date: document.getElementById('f-date').value,
      desc: document.getElementById('f-desc').value.trim(),
      merchant: document.getElementById('f-merchant').value.trim(),
      category: document.getElementById('f-category').value,
      amount: Math.round(amount * 100) / 100
    };
    H.addTransaction(tx);
    document.getElementById('form-note').textContent = 'Added: ' + tx.desc + ' (' + H.money(tx.amount) + ').';
    ev.target.reset();
    document.getElementById('f-date').value = '2026-11-25';
    renderTotals();
    renderRows();
  });

  fillSelects();
  renderTotals();
  renderRows();
})();
