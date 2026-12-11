import { describe, expect, it } from "vitest";
import { renderHook } from "@testing-library/react";
import type { Transaction } from "@/types";
import type { ContaBancaria } from "@/hooks/useContasBancarias";
import { filterByMonth, openingBalanceForYear } from "./monthlyTotals";
import { saldosPorConta } from "./saldosContas";
import { useAnnualSummary } from "@/hooks/useAnnualSummary";

const base = 409000;
function tx(id: string, date: string, type: Transaction["type"], value: number): Transaction {
  return { id, date, type, value, category: "A classificar", description: id, month: "01/2026", conta_id: "bank" };
}
const transactions = [tx("dec-in", "2026-12-31", "Entrada", 20000), tx("dec-out", "2026-12-31", "Saída", 3000), tx("jan", "2027-01-01", "Saída", 1000)];
const contas: ContaBancaria[] = [
  { id: "bank", nome: "Banco", banco: null, tipo: "corrente", historico: false, saldo_abertura: 409000, data_abertura: "2026-01-01" },
  { id: "history", nome: "Histórico consolidado", banco: null, tipo: "corrente", historico: true, saldo_abertura: 0, data_abertura: null },
];

describe("abertura anual sem movimentar o caixa", () => {
  it("preserva a base histórica de R$ 409.000 para 2026", () => {
    expect(openingBalanceForYear(transactions, base, 2026)).toBe(409000);
  });
  it("inclui só movimentos anteriores a janeiro na abertura de 2027", () => {
    expect(openingBalanceForYear(transactions, base, 2027)).toBe(426000);
  });
  it("saldo final de 2026 é igual à abertura de 2027", () => {
    const old = renderHook(() => useAnnualSummary(transactions, base, 2026));
    expect(old.result.current.caixaAtual).toBe(426000);
    expect(old.result.current.caixaAtual).toBe(openingBalanceForYear(transactions, base, 2027));
  });
  it("movimento de janeiro entra uma única vez", () => {
    const { result } = renderHook(() => useAnnualSummary(transactions, base, 2027));
    expect(result.current).toMatchObject({ saldoInicialAno: 426000, totalEntradas: 0, totalSaidas: 1000, caixaAtual: 425000 });
    expect(result.current.months[0].saldoAcumulado).toBe(425000);
  });
  it("a soma das contas mantém a base histórica, sem duplicar o ano anterior", () => {
    const before = saldosPorConta(contas, transactions, base);
    openingBalanceForYear(transactions, base, 2027);
    expect(saldosPorConta(contas, transactions, base)).toEqual(before);
    expect(Object.values(before).reduce((s, v) => s + v, 0)).toBe(425000);
  });
  it("voltar a 2026 não inclui janeiro de 2027", () => {
    expect(filterByMonth(transactions, "12", 2026).map(t => t.id)).toEqual(["dec-in", "dec-out"]);
    expect(filterByMonth(transactions, "01", 2026)).toEqual([]);
  });
  it("lançamento atrasado atualiza a abertura e não cria lançamento de virada", () => {
    const late = [...transactions, tx("late", "2026-12-30", "Entrada", 123.45)];
    expect(openingBalanceForYear(late, base, 2027)).toBe(426123.45);
    expect(late).toHaveLength(4);
    expect(transactions).toHaveLength(3);
  });
  it("meses fechados continuam sendo contabilizados, sem desbloqueá-los", () => {
    const closed = [tx("closed", "2026-01-10", "Entrada", 10)];
    const { result } = renderHook(() => useAnnualSummary(closed, base, 2026));
    expect(result.current.months[0]).toMatchObject({ locked: true, entradas: 10, saldoAcumulado: 409010 });
    expect(openingBalanceForYear(closed, base, 2027)).toBe(409010);
  });
});