import { Link } from "react-router-dom";
import { formatRupiah } from "../utils/formatNumber";

export default function ExpenseItem({ expense, onDelete }) {
  const handleDelete = () => {
    if (confirm("Yakin mau menghapus data ini?")) {
      onDelete(expense.id);
    }
  };

  return (
    <div className="p-4 
      bg-white dark:bg-gray-800 
      shadow dark:shadow-gray-700 
      rounded 
      flex justify-between items-center 
      transition-all duration-300"
    >
      <div>
        <p className="font-semibold text-gray-900 dark:text-gray-100">
          {expense.name}
        </p>

        <p className="text-sm text-gray-600 dark:text-gray-300">
          {formatRupiah(expense.amount)}
        </p>

        <p className="text-xs text-gray-500 dark:text-gray-400">
          {expense.category}
        </p>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          {expense.date}
        </p>
      </div>

      <div className="space-x-4">
        <Link
          to={`/edit/${expense.id}`}
          className="text-blue-600 dark:text-blue-400 hover:underline"
        >
          Edit
        </Link>

        <button
          onClick={handleDelete}
          className="text-red-600 dark:text-red-400 hover:underline"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
