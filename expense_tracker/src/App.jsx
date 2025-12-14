import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import AddExpense from "./pages/AddExpense";
import EditExpense from "./pages/EditExpense";
import Navbar from "./components/Navbar"; // <-- penting

function App() {
  return (
    <BrowserRouter>

      <Navbar />  {/* <-- Tambahkan ini */}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/add" element={<AddExpense />} />
        <Route path="/edit/:id" element={<EditExpense />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
