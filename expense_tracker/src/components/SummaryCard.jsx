import { formatRupiah } from "../utils/formatNumber";

function SummaryCard({ title, amount }) {
  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow transition">
      <h3 className="text-lg font-semibold dark:text-white">{title}</h3>
      <p className="text-xl font-bold dark:text-blue-300">
        {formatRupiah(amount)}
      </p>
    </div>
  );
}

export default SummaryCard;
