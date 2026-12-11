import { useTransactions } from "@/hooks/useTransactions";
import { useAnnualSummary } from "@/hooks/useAnnualSummary";
import { Header } from "@/components/layout/Header";
import { AnnualTable } from "@/components/resumo/AnnualTable";
import { TotalizadorCards } from "@/components/resumo/TotalizadorCards";
import { BalancoBarChart } from "@/components/resumo/BalancoBarChart";
import { YearSelector } from "@/components/lancamentos/YearSelector";

export default function ResumoPage() {
  const { transactions, config, selectedYear, setSelectedYear } = useTransactions();
  const { months, acumuladoAno, caixaAtual, saldoInicialAno } = useAnnualSummary(transactions, config.saldoAnterior, selectedYear);

  return (
    <div className="flex flex-col h-full">
      <Header title="Resumo Anual" />
      <div className="flex-1 overflow-y-auto p-4 pb-20 md:pb-4 space-y-4">
        <YearSelector year={selectedYear} onSelect={setSelectedYear} transactions={transactions} />
        <AnnualTable months={months} />
        <TotalizadorCards saldoAnterior={saldoInicialAno} acumuladoAno={acumuladoAno} caixaAtual={caixaAtual} ano={selectedYear} />
        <BalancoBarChart months={months} />
      </div>
    </div>
  );
}
