import type { Transaction } from "@/types";
import { financialCalendar } from "@/utils/financialCalendar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export function YearSelector({ year, onSelect, transactions }: {
  year: number; onSelect: (year: number) => void; transactions: Transaction[];
}) {
  const current = financialCalendar().year;
  const years = [...new Set([year, current, current + 1, ...transactions.map(t => Number(t.date.slice(0, 4)))])]
    .filter(Number.isFinite).sort((a, b) => b - a);
  return (
    <Select value={String(year)} onValueChange={value => onSelect(Number(value))}>
      <SelectTrigger aria-label="Ano de consulta" className="w-32 shrink-0"><SelectValue /></SelectTrigger>
      <SelectContent>{years.map(y => <SelectItem key={y} value={String(y)}>{y}</SelectItem>)}</SelectContent>
    </Select>
  );
}