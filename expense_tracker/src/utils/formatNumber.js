export function formatRupiah(number) {
  return Number(number).toLocaleString("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,  // hilangkan ",00"
    maximumFractionDigits: 0
  });
}
