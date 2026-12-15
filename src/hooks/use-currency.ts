import { useContext } from "react";
import { CurrencyContext, type CurrencyContextValue } from "@/hooks/currency-context";

export function useCurrency(): CurrencyContextValue {
  const value = useContext(CurrencyContext);
  if (!value) {
    throw new Error("useCurrency must be used within CurrencyProvider");
  }
  return value;
}
