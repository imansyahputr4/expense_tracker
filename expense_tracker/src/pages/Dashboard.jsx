import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getExpenses, deleteExpense } from "../utils/localStorage";
import ExpenseList from "../components/ExpenseList";
import SummaryCard from "../components/SummaryCard";
import { isThisWeek, isThisMonth, isThisYear } from "../utils/dateHelpers";
import WeeklyChart from "../components/WeeklyChart";

export default function Dashboard() {
  const [expenses, setExpenses] = useState([]);
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );

  // apply theme
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  useEffect(() => {
    setExpenses(getExpenses());
  }, []);

  const handleDelete = (id) => {
    deleteExpense(id);
    setExpenses(getExpenses());
  };

  const weeklyTotal = expenses
    .filter((item) => isThisWeek(item.date))
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const monthlyTotal = expenses
    .filter((item) => isThisMonth(item.date))
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const yearlyTotal = expenses
    .filter((item) => isThisYear(item.date))
    .reduce((sum, item) => sum + Number(item.amount), 0);

  return (
    <div className="p-6 space-y-6 bg-white text-black dark:bg-gray-900 dark:text-white min-h-screen">

      {/* HEADER WITH DARK MODE BUTTON */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Dashboard</h1>

        <button
          onClick={() => setDarkMode(!darkMode)}
          className="px-4 py-2 rounded-lg border dark:border-gray-600"
        >
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
      </div>

      {/* SUMMARY CARD */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <SummaryCard title="Pengeluaran Minggu Ini" amount={weeklyTotal} />
        <SummaryCard title="Pengeluaran Bulan Ini" amount={monthlyTotal} />
        <SummaryCard title="Pengeluaran Tahun Ini" amount={yearlyTotal} />
      </div>

      {/* CHART */}
      <WeeklyChart expenses={expenses} />

      {/* BUTTON TAMBAH */}
      <div className="flex justify-end">
        <Link
          to="/add"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          + Tambah Pengeluaran
        </Link>
      </div>

      {/* LIST */}
      <ExpenseList expenses={expenses} onDelete={handleDelete} />
    </div>
  );
}
