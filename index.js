let budget = parseFloat(localStorage.getItem("budget")) || 0;
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function save() {
  localStorage.setItem("budget", budget);
  localStorage.setItem("expenses", JSON.stringify(expenses));
}

function render() {
  const total = expenses.reduce((sum, e) => sum + e.cost, 0);
  document.getElementById("totalBudget").textContent = budget;
  document.getElementById("totalExpenses").textContent = total;
  document.getElementById("balance").textContent = budget - total;

  const list = document.getElementById("expenseList");

  if (expenses.length === 0) {
    list.innerHTML =
      '<p class="text-slate-400 text-center">No expenses yet</p>';
    return;
  }

  list.innerHTML = expenses
    .map(
      (e) => `
    <div class="flex items-center justify-between border-l-4 border-violet-500 bg-violet-50 rounded-lg px-4 py-3">
      <span class="font-medium text-slate-700">${e.title}</span>
      <div class="flex items-center gap-4">
        <span class="text-slate-600 font-semibold">${e.cost}</span>
        <button onclick="editExpense(${e.id})" class="text-violet-500 hover:text-violet-700">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
        </button>
        <button onclick="deleteExpense(${e.id})" class="text-violet-500 hover:text-red-600">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M9.5 7V4a1 1 0 011-1h3a1 1 0 011 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>
  `,
    )
    .join("");
}

function setBudget() {
  const val = parseFloat(document.getElementById("budgetInput").value);
  if (isNaN(val) || val < 0) {
    alert("Please enter a valid budget amount");
    return;
  }
  budget += val;
  document.getElementById("budgetInput").value = "";
  save();
  render();
}

function addExpense() {
  const title = document.getElementById("titleInput").value.trim();
  const cost = parseFloat(document.getElementById("costInput").value);

  if (!title) {
    alert("Please enter a product title");
    return;
  }
  if (isNaN(cost) || cost < 0) {
    alert("Please enter a valid cost");
    return;
  }

  const currentTotal = expenses.reduce((sum, e) => sum + e.cost, 0);
  const available = budget - currentTotal;

  if (cost > available) {
    alert(`Cost exceeds your available balance of ${available}`);
    return;
  }

  expenses.push({ id: Date.now(), title, cost });
  document.getElementById("titleInput").value = "";
  document.getElementById("costInput").value = "";
  save();
  render();
}

function deleteExpense(id) {
  expenses = expenses.filter((e) => e.id !== id);
  save();
  render();
}

function editExpense(id) {
  const exp = expenses.find((e) => e.id === id);
  if (!exp) return;

  const newTitle = prompt("Edit title:", exp.title);
  if (newTitle === null) return;
  const newCost = prompt("Edit cost:", exp.cost);
  if (newCost === null) return;

  const cost = parseFloat(newCost);
  if (!newTitle.trim() || isNaN(cost) || cost < 0) {
    alert("Invalid input");
    return;
  }

  const otherExpensesTotal = expenses
    .filter((e) => e.id !== id)
    .reduce((sum, e) => sum + e.cost, 0);
  const available = budget - otherExpensesTotal;

  if (cost > available) {
    alert(`Cost exceeds your available balance of ${available}`);
    return;
  }

  exp.title = newTitle.trim();
  exp.cost = cost;
  save();
  render();
}

render();
