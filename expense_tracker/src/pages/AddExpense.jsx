import { useState } from "react";
import { addExpense } from "../utils/localStorage";
import { useNavigate } from "react-router-dom";

export default function AddExpense() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    amount: "",
    category: "",
    date: "",
    note: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.amount || !form.date || !form.category) {
      alert("Semua field kecuali catatan wajib diisi!");
      return;
    }

    addExpense(form);
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen w-full 
      bg-gray-100 dark:bg-gray-900 
      text-gray-900 dark:text-gray-100 
      px-6 py-10 transition-colors">

      <div className="max-w-xl mx-auto bg-white dark:bg-gray-800 
        shadow rounded p-6">

        <h1 className="text-2xl font-bold mb-4">Tambah Pengeluaran</h1>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Nama */}
          <div>
            <label className="block mb-1 font-semibold">Nama Pengeluaran</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full p-2 border rounded 
              bg-gray-50 dark:bg-gray-700 
              text-gray-900 dark:text-gray-100"
            />
          </div>

          {/* Jumlah */}
          <div>
            <label className="block mb-1 font-semibold">Jumlah (Rp)</label>
            <input
              type="number"
              name="amount"
              value={form.amount}
              onChange={handleChange}
              className="w-full p-2 border rounded 
              bg-gray-50 dark:bg-gray-700 
              text-gray-900 dark:text-gray-100"
            />
          </div>

          {/* Kategori */}
          <div>
            <label className="block mb-1 font-semibold">Kategori</label>
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className="w-full p-2 border rounded 
              bg-gray-50 dark:bg-gray-700 
              text-gray-900 dark:text-gray-100"
            >
              <option value="">Pilih Kategori</option>
              <option value="Makanan">Makanan</option>
              <option value="Transport">Transport</option>
              <option value="Belanja">Belanja</option>
              <option value="Hiburan">Hiburan</option>
              <option value="Lainnya">Lainnya</option>
            </select>
          </div>

          {/* Tanggal */}
          <div>
            <label className="block mb-1 font-semibold">Tanggal</label>
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              className="w-full p-2 border rounded 
              bg-gray-50 dark:bg-gray-700 
              text-gray-900 dark:text-gray-100"
            />
          </div>

          {/* Catatan */}
          <div>
            <label className="block mb-1 font-semibold">
              Catatan (opsional)
            </label>
            <textarea
              name="note"
              value={form.note}
              onChange={handleChange}
              className="w-full p-2 border rounded 
              bg-gray-50 dark:bg-gray-700 
              text-gray-900 dark:text-gray-100"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-semibold py-2 
              rounded hover:bg-blue-700 transition"
          >
            Simpan
          </button>
        </form>
      </div>
    </div>
  );
}
