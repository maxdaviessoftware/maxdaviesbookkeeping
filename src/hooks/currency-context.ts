import { createContext } from "react";
import type { Currency } from "@/lib/currency";

export type CurrencyContextValue = {
  currency: Currency;
  setCurrency: (currency: Currency) => void;
};

export const CurrencyContext = createContext<CurrencyContextValue | null>(null);
