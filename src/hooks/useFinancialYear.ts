import { useEffect, useRef, useState } from "react";
import { financialCalendar } from "@/utils/financialCalendar";

/** Page-local selection: reading an old year never changes shared configuration. */
export function useFinancialYear() {
  const [selectedYear, setSelectedYear] = useState(() => financialCalendar().year);
  const calendarYear = useRef(financialCalendar().year);
  useEffect(() => {
    const checkYear = () => {
      const next = financialCalendar().year;
      if (next !== calendarYear.current) {
        calendarYear.current = next;
        setSelectedYear(next);
      }
    };
    const onVisible = () => { if (document.visibilityState === "visible") checkYear(); };
    window.addEventListener("focus", checkYear);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      window.removeEventListener("focus", checkYear);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);
  return { selectedYear, setSelectedYear };
}