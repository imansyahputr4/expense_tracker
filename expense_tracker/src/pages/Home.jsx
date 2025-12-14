import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="min-h-screen w-full 
                    flex flex-col items-center justify-center text-center px-6
                    bg-gray-100 dark:bg-gray-900 transition-colors duration-300">

      <h1 className="text-5xl font-extrabold text-gray-800 dark:text-gray-100">
        Kelola Pengeluaranmu Dengan Mudah
      </h1>

      <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 max-w-2xl">
        Expense Tracker membantumu mencatat, mengelola, dan memantau pengeluaran harian, mingguan, hingga bulanan
        dengan tampilan sederhana dan fitur lengkap.
      </p>

      <Link
        to="/dashboard"
        className="mt-8 px-6 py-3 bg-blue-600 dark:bg-blue-700 
                   text-white font-semibold text-lg rounded-lg shadow 
                   hover:bg-blue-700 dark:hover:bg-blue-800 transition"
      >
        Masuk ke Dashboard
      </Link>
    </div>
  );
}

export default Home;
