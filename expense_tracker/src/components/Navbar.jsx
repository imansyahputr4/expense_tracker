import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const { pathname } = useLocation();

  const linkClass = (path) =>
    pathname === path
      ? "text-blue-600 dark:text-blue-400 font-semibold" // link aktif biru, support dark mode
      : "text-gray-700 dark:text-gray-200"; // link non-aktif, support dark mode

  return (
    <nav className="border-b bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700 px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-bold text-gray-900 dark:text-white">
        Expense Tracker
      </h1>

      <div className="space-x-6">
        <Link to="/" className={linkClass("/")}>
          Home
        </Link>

        <Link to="/dashboard" className={linkClass("/dashboard")}>
          Dashboard
        </Link>
      </div>
    </nav>
  );
}
