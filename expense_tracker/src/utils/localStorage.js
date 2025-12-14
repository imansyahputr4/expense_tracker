const STORAGE_KEY = "expenses";

export function getExpenses() {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

export function saveExpenses(expenses) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
}

export function addExpense(expense) {
  const expenses = getExpenses();

  const newExpense = {
    id: Date.now(),
    ...expense,
  };

  expenses.push(newExpense);
  saveExpenses(expenses);
}

export function updateExpense(id, updatedData) {
  const expenses = getExpenses();

  const updated = expenses.map((exp) =>
    exp.id === id ? { ...exp, ...updatedData } : exp
  );

  saveExpenses(updated);
}

export function deleteExpense(id) {
  const expenses = getExpenses();
  const filtered = expenses.filter((exp) => exp.id !== id);
  saveExpenses(filtered);
}
