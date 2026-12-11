/** Financial navigation follows the company's calendar, not the device timezone. */
export function financialCalendar(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit",
  }).formatToParts(now);
  return {
    year: Number(parts.find(p => p.type === "year")?.value),
    month: parts.find(p => p.type === "month")?.value ?? "01",
  };
}