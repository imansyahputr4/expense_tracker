import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getExpenses, updateExpense } from "../utils/localStorage";
import ExpenseForm from "../components/ExpenseForm";

export default function EditExpense() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [expense, setExpense] = useState(null);

  useEffect(() => {
    const all = getExpenses();
    const found = all.find((item) => item.id === Number(id));
    setExpense(found);
  }, [id]);

  const handleUpdate = (updatedData) => {
    updateExpense(Number(id), updatedData);
    navigate("/dashboard");
  };

  if (!expense)
    return (
      <p className="p-6 text-gray-900 dark:text-gray-100">
        Memuat...
      </p>
    );

  return (
    <div className="min-h-screen w-full 
      bg-gray-100 dark:bg-gray-900 
      text-gray-900 dark:text-gray-100 
      px-6 py-10 transition-colors">

      <div className="max-w-xl mx-auto 
        bg-white dark:bg-gray-800 
        shadow rounded p-6">

        <h1 className="text-2xl font-bold mb-4">Edit Pengeluaran</h1>

        <ExpenseForm onSubmit={handleUpdate} initialData={expense} />
      </div>
    </div>
  );
}
