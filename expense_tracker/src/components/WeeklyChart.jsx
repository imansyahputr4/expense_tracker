import { Bar } from "react-chartjs-2";
import {
  Chart,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

Chart.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

export default function WeeklyChart({ expenses }) {
  const days = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

  const amounts = Array(7).fill(0);

  expenses.forEach((ex) => {
    const dayIndex = new Date(ex.date).getDay();
    amounts[dayIndex] += Number(ex.amount);
  });

  const data = {
    labels: days,
    datasets: [
      {
        label: "Pengeluaran Mingguan",
        data: amounts,
        backgroundColor: "#3b82f6",
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow transition h-64">
      <Bar data={data} options={options} />
    </div>
  );
}
