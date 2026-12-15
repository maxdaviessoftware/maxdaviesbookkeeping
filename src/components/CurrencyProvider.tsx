import { useCallback, useMemo, useState, type ReactNode } from "react";
import { CurrencyContext } from "@/hooks/currency-context";
import { initialCurrency, saveCurrency, type Currency } from "@/lib/currency";

const CurrencyProvider = ({ children }: { children: ReactNode }) => {
  const [currency, setCurrencyState] = useState<Currency>(initialCurrency);

  const setCurrency = useCallback((next: Currency) => {
    setCurrencyState(next);
    saveCurrency(next);
  }, []);

  const value = useMemo(() => ({ currency, setCurrency }), [currency, setCurrency]);

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>;
};

export default CurrencyProvider;
