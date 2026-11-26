// goals.js — the Goals page: totals, the goal list, adding money to a
// goal, and starting a new goal.
(function () {
  'use strict';
  var H = window.Hearth;

  function renderTotals() {
    var saved = H.state.goals.reduce(function (s, g) { return s + g.saved; }, 0);
    var target = H.state.goals.reduce(function (s, g) { return s + g.target; }, 0);
    document.getElementById('goals-saved').textContent = H.money(saved, 0);
    document.getElementById('goals-left').textContent = H.money(target - saved, 0);
    var closest = H.state.goals.slice().sort(function (a, b) {
      return (b.saved / b.target) - (a.saved / a.target);
    })[0];
    if (closest) {
      document.getElementById('goals-closest').textContent = Math.round(closest.saved / closest.target * 100) + '%';
      document.getElementById('goals-closest-sub').textContent = closest.name;
    }
    document.getElementById('goals-month').textContent = H.money(H.savedTotal(), 0);
  }

  function renderList() {
    document.getElementById('goal-list').innerHTML = H.state.goals.map(function (g) {
      var pct = Math.min(100, Math.round(g.saved / g.target * 100));
      var left = g.target - g.saved;
      return '<div class="goal"><div class="goal-head"><b>' + H.esc(g.name) + '</b>' +
        '<span>' + H.money(g.saved, 0) + ' of ' + H.money(g.target, 0) + '</span></div>' +
        '<div class="bar"><i style="width:' + pct + '%"></i></div>' +
        '<p class="sub">' + pct + '% saved · ' + (left > 0 ? H.money(left, 0) + ' to go' : 'Reached!') +
        ' — ' + H.esc(g.note || '') + '</p></div>';
    }).join('');
  }

  function fillGoalSelect() {
    document.getElementById('c-goal').innerHTML = H.state.goals.map(function (g) {
      return '<option value="' + g.id + '">' + H.esc(g.name) + '</option>';
    }).join('');
  }

  document.getElementById('contribute-form').addEventListener('submit', function (ev) {
    ev.preventDefault();
    var amount = parseFloat(document.getElementById('c-amount').value);
    var goal = null;
    H.state.goals.forEach(function (g) {
      if (g.id === document.getElementById('c-goal').value) goal = g;
    });
    if (!goal || !isFinite(amount) || amount <= 0) {
      document.getElementById('c-note').textContent = 'Pick a goal and an amount above zero.';
      return;
    }
    goal.saved = Math.round((goal.saved + amount) * 100) / 100;
    H.saveState();
    document.getElementById('c-note').textContent =
      H.money(amount, 0) + ' added to ' + goal.name + ' — now ' + H.money(goal.saved, 0) + ' saved.';
    ev.target.reset();
    fillGoalSelect();
    renderTotals();
    renderList();
  });

  document.getElementById('new-goal-form').addEventListener('submit', function (ev) {
    ev.preventDefault();
    var target = parseFloat(document.getElementById('n-target').value);
    var name = document.getElementById('n-name').value.trim();
    if (!name || !isFinite(target) || target <= 0) {
      document.getElementById('n-note-status').textContent = 'Give the goal a name and a target above zero.';
      return;
    }
    H.state.goals.push({
      id: 'g' + Date.now().toString(36),
      name: name,
      target: Math.round(target),
      saved: 0,
      note: document.getElementById('n-note').value.trim()
    });
    H.saveState();
    document.getElementById('n-note-status').textContent = 'Goal created: ' + name + '.';
    ev.target.reset();
    fillGoalSelect();
    renderTotals();
    renderList();
  });

  fillGoalSelect();
  renderTotals();
  renderList();
})();
