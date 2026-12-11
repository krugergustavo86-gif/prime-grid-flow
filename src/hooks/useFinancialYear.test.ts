import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { financialCalendar } from "@/utils/financialCalendar";
import { useFinancialYear } from "./useFinancialYear";

afterEach(() => { vi.useRealTimers(); });
describe("ano de consulta individual", () => {
  it("abre 2027 no primeiro acesso de 1/jan em Brasília", () => {
    vi.useFakeTimers(); vi.setSystemTime(new Date("2027-01-01T03:00:00Z"));
    expect(renderHook(() => useFinancialYear()).result.current.selectedYear).toBe(2027);
  });
  it("não vira antes da meia-noite de Brasília", () => {
    expect(financialCalendar(new Date("2027-01-01T02:59:59Z"))).toEqual({ year: 2026, month: "12" });
  });
  it("uma consulta antiga não muda a outra sessão nem é perdida no foco do mesmo ano", () => {
    vi.useFakeTimers(); vi.setSystemTime(new Date("2027-01-01T12:00:00Z"));
    const a = renderHook(() => useFinancialYear());
    const b = renderHook(() => useFinancialYear());
    act(() => { a.result.current.setSelectedYear(2026); window.dispatchEvent(new Event("focus")); });
    expect(a.result.current.selectedYear).toBe(2026);
    expect(b.result.current.selectedYear).toBe(2027);
  });
  it("uma tela já aberta acompanha a virada ao recuperar o foco", () => {
    vi.useFakeTimers(); vi.setSystemTime(new Date("2026-12-31T23:00:00Z"));
    const { result } = renderHook(() => useFinancialYear());
    expect(result.current.selectedYear).toBe(2026);
    vi.setSystemTime(new Date("2027-01-01T03:00:00Z"));
    act(() => window.dispatchEvent(new Event("focus")));
    expect(result.current.selectedYear).toBe(2027);
  });
});