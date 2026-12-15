import { cn } from "@/lib/utils";
import { useCurrency } from "@/hooks/use-currency";
import type { Currency } from "@/lib/currency";

const OPTIONS: { value: Currency; label: string; hint: string }[] = [
  { value: "GBP", label: "GBP", hint: "Show prices in pounds sterling" },
  { value: "USD", label: "USD", hint: "Show prices in US dollars" },
];

const CurrencySwitch = ({ className }: { className?: string }) => {
  const { currency, setCurrency } = useCurrency();

  return (
    <div
      role="radiogroup"
      aria-label="Currency"
      className={cn(
        "inline-flex items-center rounded-full border border-border bg-secondary p-0.5",
        className,
      )}
    >
      {OPTIONS.map((option) => {
        const selected = currency === option.value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={selected}
            title={option.hint}
            onClick={() => setCurrency(option.value)}
            className={cn(
              "rounded-full px-2.5 py-1 text-xs font-semibold leading-none transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1",
              selected ? "bg-primary text-primary-foreground" : "text-text-light hover:text-foreground",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
};

export default CurrencySwitch;
