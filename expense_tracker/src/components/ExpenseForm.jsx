import { useState, useEffect } from "react";

function ExpenseForm({ onSubmit, initialData }) {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [note, setNote] = useState("");

  // Prefill untuk Edit Mode
  useEffect(() => {
    if (initialData) {
      setName(initialData.name);
      setAmount(initialData.amount);
      setCategory(initialData.category);
      setDate(initialData.date);
      setNote(initialData.note);
    }
  }, [initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const data = {
      name,
      amount: Number(amount),
      category,
      date,
      note,
    };

    onSubmit(data);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 bg-white dark:bg-gray-900 
                 p-6 rounded-lg shadow max-w-xl mx-auto 
                 transition"
    >
      {/* Nama */}
      <div>
        <label className="font-medium text-gray-800 dark:text-gray-200">
          Nama Pengeluaran
        </label>
        <input
          type="text"
          className="w-full p-2 border rounded 
                     bg-gray-50 dark:bg-gray-800 
                     text-gray-900 dark:text-white 
                     border-gray-300 dark:border-gray-700"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>

      {/* Jumlah */}
      <div>
        <label className="font-medium text-gray-800 dark:text-gray-200">
          Jumlah (Rp)
        </label>
        <input
          type="number"
          className="w-full p-2 border rounded
                     bg-gray-50 dark:bg-gray-800 
                     text-gray-900 dark:text-white
                     border-gray-300 dark:border-gray-700"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
      </div>

      {/* Kategori */}
      <div>
        <label className="font-medium text-gray-800 dark:text-gray-200">
          Kategori
        </label>
        <input
          type="text"
          className="w-full p-2 border rounded
                     bg-gray-50 dark:bg-gray-800 
                     text-gray-900 dark:text-white
                     border-gray-300 dark:border-gray-700"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        />
      </div>

      {/* Tanggal */}
      <div>
        <label className="font-medium text-gray-800 dark:text-gray-200">
          Tanggal
        </label>
        <input
          type="date"
          className="w-full p-2 border rounded
                     bg-gray-50 dark:bg-gray-800 
                     text-gray-900 dark:text-white
                     border-gray-300 dark:border-gray-700"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />
      </div>

      {/* Catatan */}
      <div>
        <label className="font-medium text-gray-800 dark:text-gray-200">
          Catatan (opsional)
        </label>
        <textarea
          className="w-full p-2 border rounded
                     bg-gray-50 dark:bg-gray-800 
                     text-gray-900 dark:text-white
                     border-gray-300 dark:border-gray-700"
          rows={3}
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="w-full bg-blue-600 dark:bg-blue-500 
                   text-white py-2 rounded 
                   hover:bg-blue-700 dark:hover:bg-blue-400 
                   transition"
      >
        Simpan
      </button>
    </form>
  );
}

export default ExpenseForm;
