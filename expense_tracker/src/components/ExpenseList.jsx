import ExpenseItem from "./ExpenseItem";

export default function ExpenseList({ expenses, onDelete }) {
  return (
    <div className="mt-4">
      <h2 className="text-xl font-semibold mb-2 text-gray-900 dark:text-gray-100">
        Daftar Pengeluaran
      </h2>

      {expenses.length === 0 ? (
        <p className="text-gray-500 dark:text-gray-400">
          Belum ada pengeluaran.
        </p>
      ) : (
        <div className="space-y-3">
          {expenses.map((item) => (
            <ExpenseItem
              key={item.id}
              expense={item}
              onDelete={onDelete} // penting untuk delete
            />
          ))}
        </div>
      )}
    </div>
  );
}
