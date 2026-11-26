// budget.js — the Budget page: totals, the editable per-category budget
// table, and the over-budget callout.
(function () {
  'use strict';
  var H = window.Hearth;

  function renderTotals() {
    var spent = H.spentByCategory();
    var budget = H.budgetTotal();
    var spentTotal = H.spendingTotal();
    document.getElementById('budget-total').textContent = H.money(budget, 0);
    document.getElementById('spent-total').textContent = H.money(spentTotal, 0);
    document.getElementById('remaining').textContent = H.money(budget - spentTotal, 0);
    var over = H.state.categories.filter(function (c) { return (spent[c.id] || 0) > c.budget; });
    document.getElementById('over-count').textContent = String(over.length);
    document.getElementById('unbudgeted').textContent = H.money(H.incomeTotal() - budget, 0);

    var box = document.getElementById('budget-callout');
    if (over.length) {
      box.innerHTML = '<div class="callout red"><p><b>' + over.length + (over.length > 1 ? ' categories are' : ' category is') +
        ' over budget:</b> ' + over.map(function (c) {
          return H.esc(c.name) + ' by ' + H.money((spent[c.id] || 0) - c.budget, 0);
        }).join(', ') + '. The rest of the month can still absorb it — ' +
        H.money(budget - spentTotal, 0) + ' is left across the whole plan.</p></div>';
    } else {
      box.innerHTML = '<div class="callout green"><p><b>Every category is inside its budget.</b> ' +
        H.money(budget - spentTotal, 0) + ' is left across the whole plan for the last five days.</p></div>';
    }
  }

  function renderRows() {
    var spent = H.spentByCategory();
    document.getElementById('budget-rows').innerHTML = H.state.categories.map(function (c) {
      var s = spent[c.id] || 0, left = c.budget - s;
      var status = s > c.budget ? '<span class="tag over">over by ' + H.money(s - c.budget, 0) + '</span>' :
        (s / c.budget > 0.85 ? '<span class="tag warn">nearly there</span>' : '<span class="tag">on track</span>');
      return '<tr><td><b>' + H.esc(c.name) + '</b></td>' +
        '<td><input type="number" min="0" step="1" value="' + c.budget + '" data-budget="' + c.id +
        '" aria-label="Monthly budget for ' + H.esc(c.name) + '" style="width:110px"></td>' +
        '<td class="num">' + H.money(s) + '</td>' +
        '<td class="num ' + (left < 0 ? 'neg' : '') + '">' + H.money(left) + '</td>' +
        '<td>' + status + '</td></tr>';
    }).join('');
  }

  function saveBudgets() {
    var changed = false;
    document.querySelectorAll('input[data-budget]').forEach(function (input) {
      var cat = H.categoryById(input.getAttribute('data-budget'));
      var v = parseFloat(input.value);
      if (cat && isFinite(v) && v >= 0 && v !== cat.budget) {
        cat.budget = Math.round(v);
        changed = true;
      }
    });
    if (changed) {
      H.saveState();
      document.getElementById('save-note').textContent = 'Budgets saved — the dashboard and reports are updated.';
    } else {
      document.getElementById('save-note').textContent = 'No budget changed.';
    }
    renderTotals();
    renderRows();
  }

  document.getElementById('budget-rows').addEventListener('change', function (ev) {
    if (ev.target.getAttribute && ev.target.getAttribute('data-budget')) saveBudgets();
  });

  renderTotals();
  renderRows();
})();
