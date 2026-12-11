import { useState, useCallback, useEffect } from "react";
import { Transaction } from "@/types";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";
import { isMonthKeyLocked, isMonthLocked as isLockedFor, useLockedMonthsVersion } from "@/utils/lockedMonths";
import { getMonthFromDate } from "@/utils/formatters";
import { filterByMonth } from "@/utils/monthlyTotals";
import { useAppConfig } from "@/hooks/useAppConfig";
import { toast } from "sonner";
import { onQueryInvalidated } from "@/lib/queryClient";
import { canonicalCategory } from "@/utils/categories";
import { useFinancialYear } from "@/hooks/useFinancialYear";

const TRANSACTIONS_PAGE_SIZE = 1000;
const MAX_PAGES = 100;

export function useTransactions() {
  const { config, setConfig, loading: configLoading } = useAppConfig();
  const { selectedYear, setSelectedYear } = useFinancialYear();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const lv = useLockedMonthsVersion();
  const [refreshTick, setRefreshTick] = useState(0);
  useEffect(() => onQueryInvalidated(["transactions"], () => setRefreshTick(t => t + 1)), []);

  useEffect(() => {
    let cancelled = false;

    const fetchAllTransactions = async () => {
      const rows: Transaction[] = [];
      for (let page = 0; page < MAX_PAGES; page++) {
        if (cancelled) return [];
        const from = page * TRANSACTIONS_PAGE_SIZE;
        const { data, error } = await supabase
          .from("transactions")
          .select("*")
          .order("date", { ascending: true })
          .order("id", { ascending: true }) // desempate estável: evita linhas repetidas/puladas entre páginas
          .range(from, from + TRANSACTIONS_PAGE_SIZE - 1);

        if (error) throw error;
        if (!data?.length) break;

        rows.push(...data.map((r) => ({
          id: r.id,
          date: r.date,
          description: r.description,
          type: r.type as "Saída" | "Entrada",
          category: canonicalCategory(r.type, r.category),
          value: Number(r.value),
          notes: r.notes || "",
          month: r.month,
          created_at: r.created_at,
          created_by: r.created_by ?? null,
          forma_pagamento: r.forma_pagamento ?? null,
          conta_id: r.conta_id ?? null,
        })));

        if (data.length < TRANSACTIONS_PAGE_SIZE) break;
      }
      return rows;
    };

    (async () => {
      try {
        const rows = await fetchAllTransactions();
        if (!cancelled) setTransactions(rows);
      } catch (err) {
        if (!cancelled) console.error("Failed to load transactions:", err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => { cancelled = true; };
  }, [refreshTick]);

  const addTransaction = useCallback(async (tx: Omit<Transaction, "id" | "month">) => {
    const month = getMonthFromDate(tx.date);
    if (isMonthKeyLocked(month)) return false;

    const { data: { user } } = await supabase.auth.getUser();

    const { data, error } = await supabase
      .from("transactions")
      .insert({
        date: tx.date,
        description: tx.description,
        type: tx.type,
        category: tx.category,
        value: tx.value,
        notes: tx.notes || "",
        month,
        created_by: user?.id ?? null,
        forma_pagamento: tx.forma_pagamento ?? null,
        conta_id: tx.conta_id ?? null,
      })
      .select()
      .single();

    if (error) {
      console.error("Failed to add transaction:", error);
      toast.error("Erro ao salvar lançamento");
      return false;
    }

    if (data) {
      setTransactions(prev => [...prev, {
        id: data.id,
        date: data.date,
        description: data.description,
        type: data.type as "Saída" | "Entrada",
        category: data.category,
        value: Number(data.value),
        notes: data.notes || "",
        month: data.month,
        created_at: data.created_at,
        created_by: data.created_by ?? null,
        forma_pagamento: data.forma_pagamento ?? null,
        conta_id: data.conta_id ?? null,
      }]);
    }
    return true;
  }, []);

  const updateTransaction = useCallback(async (id: string, updates: Partial<Omit<Transaction, "id" | "month">>) => {
    const dbUpdates: Record<string, unknown> = { ...updates };
    if (updates.date) dbUpdates.month = getMonthFromDate(updates.date);

    const { error } = await supabase
      .from("transactions")
      .update(dbUpdates as Database["public"]["Tables"]["transactions"]["Update"])
      .eq("id", id);
    if (error) {
      console.error("Failed to update transaction:", error);
      toast.error("Erro ao atualizar lançamento");
      return false;
    }

    setTransactions(prev => prev.map(t => {
      if (t.id !== id) return t;
      const updated = { ...t, ...updates };
      if (updates.date) updated.month = getMonthFromDate(updates.date);
      return updated;
    }));
    return true;
  }, []);

  const deleteTransaction = useCallback(async (id: string) => {
    const { error } = await supabase.from("transactions").delete().eq("id", id);
    if (error) {
      console.error("Failed to delete transaction:", error);
      toast.error("Erro ao excluir lançamento");
      return;
    }
    setTransactions(prev => prev.filter(t => t.id !== id));
  }, []);

  const getTransactionsByMonth = useCallback((monthNum: string) => {
    return filterByMonth(transactions, monthNum, selectedYear);
  }, [transactions, selectedYear]);

  const isMonthLocked = useCallback((monthNum: string) => {
    return isLockedFor(monthNum, selectedYear);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedYear, lv]);

  return {
    transactions, config, setConfig, selectedYear, setSelectedYear, loading: loading || configLoading,
    addTransaction, updateTransaction, deleteTransaction,
    getTransactionsByMonth, isMonthLocked,
  };
}
