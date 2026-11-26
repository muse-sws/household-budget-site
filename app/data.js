// data.js — Hearth Ledger's data: the seed household figures and the tiny
// store that keeps them. Everything the site shows comes from here; the
// browser keeps edits in localStorage, and the seed below is what a fresh
// visit starts from. No network request is ever made.
(function () {
  'use strict';

  var STORE_KEY = 'hearth-ledger-v1';

  // The Rivera household: two incomes, two kids, one dog, November 2026.
  var SEED = {
    household: 'The Rivera Household',
    month: '2026-11',
    monthLabel: 'November 2026',
    categories: [
      { id: 'housing', name: 'Housing', budget: 1850, color: '#1e4d3a' },
      { id: 'groceries', name: 'Groceries', budget: 720, color: '#2e7d5b' },
      { id: 'dining', name: 'Dining Out', budget: 320, color: '#c96f3f' },
      { id: 'transport', name: 'Transport', budget: 410, color: '#4a7fa5' },
      { id: 'utilities', name: 'Utilities', budget: 310, color: '#7a6aa8' },
      { id: 'entertainment', name: 'Entertainment', budget: 180, color: '#d9a441' },
      { id: 'health', name: 'Health', budget: 240, color: '#b3402e' },
      { id: 'kids', name: 'Kids & School', budget: 380, color: '#5b8c5a' },
      { id: 'pets', name: 'Pets', budget: 120, color: '#a8763e' },
      { id: 'clothing', name: 'Clothing', budget: 150, color: '#8a6d5b' },
      { id: 'savings', name: 'Savings', budget: 900, color: '#1e4d3a' },
      { id: 'misc', name: 'Misc', budget: 200, color: '#8a94a6' }
    ],
    // amount: positive = money in, negative = money out.
    transactions: [
      { id: 't01', date: '2026-11-01', desc: 'Monthly rent', merchant: 'Maple Court Apartments', category: 'housing', amount: -1750.00 },
      { id: 't02', date: '2026-11-01', desc: 'Salary — Maya', merchant: 'Riverside School District', category: 'income', amount: 4200.00 },
      { id: 't03', date: '2026-11-01', desc: 'Salary — Daniel', merchant: 'St. Mary Hospital', category: 'income', amount: 3650.00 },
      { id: 't04', date: '2026-11-02', desc: 'Weekly shop', merchant: 'GreenMart', category: 'groceries', amount: -186.40 },
      { id: 't05', date: '2026-11-03', desc: 'Monthly transit pass', merchant: 'Metro Transit', category: 'transport', amount: -98.00 },
      { id: 't06', date: '2026-11-03', desc: 'Electricity bill', merchant: 'City Power & Light', category: 'utilities', amount: -132.55 },
      { id: 't07', date: '2026-11-04', desc: 'Daycare', merchant: 'Sunny Daycare', category: 'kids', amount: -240.00 },
      { id: 't08', date: '2026-11-05', desc: 'Lunch', merchant: 'Corner Bakery', category: 'dining', amount: -24.50 },
      { id: 't09', date: '2026-11-06', desc: 'Weekly shop', merchant: 'GreenMart', category: 'groceries', amount: -154.20 },
      { id: 't10', date: '2026-11-07', desc: 'Fuel', merchant: 'Route 9 Petrol', category: 'transport', amount: -52.30 },
      { id: 't11', date: '2026-11-07', desc: 'Movie night', merchant: 'Starlight Cinema', category: 'entertainment', amount: -38.00 },
      { id: 't12', date: '2026-11-08', desc: 'Prescriptions', merchant: 'HealthFirst Pharmacy', category: 'health', amount: -46.80 },
      { id: 't13', date: '2026-11-09', desc: 'Water bill', merchant: 'City Water', category: 'utilities', amount: -58.40 },
      { id: 't14', date: '2026-11-10', desc: 'Internet', merchant: 'NorthLink Broadband', category: 'utilities', amount: -79.00 },
      { id: 't15', date: '2026-11-11', desc: 'Takeaway dinner', merchant: 'Noodle House', category: 'dining', amount: -42.75 },
      { id: 't16', date: '2026-11-12', desc: 'Weekly shop', merchant: 'GreenMart', category: 'groceries', amount: -172.85 },
      { id: 't17', date: '2026-11-13', desc: "Kids' shoes", merchant: 'Little Steps Shoes', category: 'clothing', amount: -64.99 },
      { id: 't18', date: '2026-11-14', desc: 'Weekend tutoring', merchant: 'Bright Minds Tutoring', category: 'income', amount: 320.00 },
      { id: 't19', date: '2026-11-14', desc: 'Vet check-up', merchant: 'Paws & Claws Vet', category: 'pets', amount: -85.00 },
      { id: 't20', date: '2026-11-15', desc: "Renter's insurance", merchant: 'SafeHome Insurance', category: 'housing', amount: -42.00 },
      { id: 't21', date: '2026-11-15', desc: 'Gym membership', merchant: 'Ironworks Fitness', category: 'health', amount: -55.00 },
      { id: 't22', date: '2026-11-16', desc: 'Dinner out', merchant: 'The Copper Kettle', category: 'dining', amount: -86.40 },
      { id: 't23', date: '2026-11-17', desc: 'Fuel', merchant: 'Route 9 Petrol', category: 'transport', amount: -48.60 },
      { id: 't24', date: '2026-11-18', desc: 'Weekly shop', merchant: 'GreenMart', category: 'groceries', amount: -163.55 },
      { id: 't25', date: '2026-11-19', desc: 'School supplies', merchant: 'Bright Minds Store', category: 'kids', amount: -58.25 },
      { id: 't26', date: '2026-11-20', desc: 'Streaming', merchant: 'StreamBox', category: 'entertainment', amount: -15.99 },
      { id: 't27', date: '2026-11-20', desc: 'Pet food', merchant: 'Pet Pantry', category: 'pets', amount: -38.40 },
      { id: 't28', date: '2026-11-21', desc: 'Lunch with friends', merchant: 'Olive & Thyme', category: 'dining', amount: -54.20 },
      { id: 't29', date: '2026-11-22', desc: 'Haircut', merchant: 'Shear Delight', category: 'misc', amount: -36.00 },
      { id: 't30', date: '2026-11-23', desc: 'Weekly shop', merchant: 'GreenMart', category: 'groceries', amount: -148.90 },
      { id: 't31', date: '2026-11-24', desc: 'Doctor visit copay', merchant: 'Riverside Clinic', category: 'health', amount: -35.00 },
      { id: 't32', date: '2026-11-24', desc: 'Birthday gift', merchant: 'Paper & Pine', category: 'misc', amount: -28.50 },
      { id: 't33', date: '2026-11-25', desc: 'Transfer to emergency fund', merchant: 'Hearth Savings', category: 'savings', amount: -900.00 },
      { id: 't34', date: '2026-11-25', desc: 'Coffee', merchant: 'Daily Grind', category: 'dining', amount: -18.60 }
    ],
    goals: [
      { id: 'g1', name: 'Emergency fund', target: 12000, saved: 8450, note: 'Six months of essentials, for the unexpected.' },
      { id: 'g2', name: 'Lakeside cabin trip', target: 3200, saved: 1150, note: 'A week by the lake next summer, all four of us.' },
      { id: 'g3', name: 'New family car', target: 9000, saved: 2300, note: 'Replace the old wagon before next winter.' },
      { id: 'g4', name: 'Kitchen refresh', target: 6500, saved: 900, note: 'New counters and a working dishwasher.' }
    ],
    // June – October, for the Reports trend chart.
    history: [
      { month: 'Jun 2026', income: 7850, spent: 5230 },
      { month: 'Jul 2026', income: 7850, spent: 5480 },
      { month: 'Aug 2026', income: 8120, spent: 5710 },
      { month: 'Sep 2026', income: 7850, spent: 5340 },
      { month: 'Oct 2026', income: 8170, spent: 5490 },
      { month: 'Nov 2026', income: 8170, spent: 4055 }
    ]
  };

  function clone(obj) { return JSON.parse(JSON.stringify(obj)); }

  function loadState() {
    try {
      var raw = window.localStorage.getItem(STORE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && parsed.transactions && parsed.categories) return parsed;
      }
    } catch (e) { /* storage unavailable: fall through to the seed */ }
    return clone(SEED);
  }

  var state = loadState();

  function saveState() {
    try { window.localStorage.setItem(STORE_KEY, JSON.stringify(state)); }
    catch (e) { /* storage unavailable: edits still work for this visit */ }
  }

  function resetState() {
    state = clone(SEED);
    saveState();
    return state;
  }

  function categoryById(id) {
    for (var i = 0; i < state.categories.length; i++) {
      if (state.categories[i].id === id) return state.categories[i];
    }
    return null;
  }

  function incomeTotal() {
    var sum = 0;
    state.transactions.forEach(function (t) { if (t.amount > 0) sum += t.amount; });
    return sum;
  }

  // Spending, not counting money moved into savings.
  function spendingTotal() {
    var sum = 0;
    state.transactions.forEach(function (t) {
      if (t.amount < 0 && t.category !== 'savings') sum += -t.amount;
    });
    return sum;
  }

  function savedTotal() {
    var sum = 0;
    state.transactions.forEach(function (t) {
      if (t.category === 'savings') sum += -t.amount;
    });
    return sum;
  }

  function spentByCategory() {
    var out = {};
    state.categories.forEach(function (c) { out[c.id] = 0; });
    state.transactions.forEach(function (t) {
      if (t.amount < 0 && out.hasOwnProperty(t.category)) out[t.category] += -t.amount;
    });
    return out;
  }

  function budgetTotal() {
    return state.categories.reduce(function (s, c) { return s + c.budget; }, 0);
  }

  function addTransaction(tx) {
    tx.id = 't' + Date.now().toString(36);
    state.transactions.push(tx);
    sortTransactions();
    saveState();
    return tx;
  }

  function deleteTransaction(id) {
    state.transactions = state.transactions.filter(function (t) { return t.id !== id; });
    saveState();
  }

  function sortTransactions() {
    state.transactions.sort(function (a, b) {
      if (a.date !== b.date) return a.date < b.date ? 1 : -1;
      return a.id < b.id ? 1 : -1;
    });
  }
  sortTransactions();

  function money(n, decimals) {
    var d = (decimals === undefined) ? 2 : decimals;
    return '$' + n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
  }

  function shortDate(iso) {
    var parts = iso.split('-');
    var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return months[Number(parts[1]) - 1] + ' ' + Number(parts[2]);
  }

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  window.Hearth = {
    state: state,
    loadState: loadState,
    saveState: saveState,
    resetState: resetState,
    categoryById: categoryById,
    incomeTotal: incomeTotal,
    spendingTotal: spendingTotal,
    savedTotal: savedTotal,
    spentByCategory: spentByCategory,
    budgetTotal: budgetTotal,
    addTransaction: addTransaction,
    deleteTransaction: deleteTransaction,
    money: money,
    shortDate: shortDate,
    esc: esc
  };
})();
