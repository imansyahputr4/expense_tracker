export function parseDate(dateString) {
  return new Date(dateString + "T00:00:00");
}

export function isThisWeek(dateString) {
  const date = parseDate(dateString);
  const today = new Date();

  const oneDay = 24 * 60 * 60 * 1000;
  const dayOfWeek = today.getDay() === 0 ? 7 : today.getDay();

  const weekStart = new Date(today.getTime() - (dayOfWeek - 1) * oneDay);
  const weekEnd = new Date(weekStart.getTime() + 6 * oneDay);

  return date >= weekStart && date <= weekEnd;
}

export function isThisMonth(dateString) {
  const date = parseDate(dateString);
  const today = new Date();

  return (
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  );
}

export function isThisYear(dateString) {
  const date = parseDate(dateString);
  const today = new Date();

  return date.getFullYear() === today.getFullYear();
}
