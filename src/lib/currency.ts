export type Currency = "GBP" | "USD";

export const CURRENCY_STORAGE_KEY = "maxdavies-currency";

/**
 * GBP copy is the live site's existing wording and must stay exact.
 * USD amounts are fixed regional prices, not an exchange-rate conversion.
 *
 * The site only states one service price (the hero starting price).
 * The US comparison is approved copy for USD mode only. Software is a
 * ceiling of $85, above the $49 service price, not a range that starts lower.
 */
export const STARTING_PRICE: Record<Currency, string> = {
  GBP: "Monthly prices from £45",
  USD: "Monthly prices from $49",
};

export const USD_PRICE_COMPARISON =
  "Most US bookkeepers charge $200–$500 a month, and software alone can cost up to $85.";

/**
 * Canonical IANA zones for the United States, including Hawaii, Alaska,
 * Guam, and American Samoa. This is not every America/* zone: Canada,
 * Mexico, and Latin America share that prefix and must stay on GBP.
 *
 * America/Puerto_Rico is omitted because tzdata shares it with many
 * non-US Caribbean countries. Visitors there still get USD when
 * navigator.language is en-US, and anyone can override with the switch.
 */
const US_TIME_ZONES = new Set([
  "America/Adak",
  "America/Anchorage",
  "America/Boise",
  "America/Chicago",
  "America/Denver",
  "America/Detroit",
  "America/Indiana/Indianapolis",
  "America/Indiana/Knox",
  "America/Indiana/Marengo",
  "America/Indiana/Petersburg",
  "America/Indiana/Tell_City",
  "America/Indiana/Vevay",
  "America/Indiana/Vincennes",
  "America/Indiana/Winamac",
  "America/Juneau",
  "America/Kentucky/Louisville",
  "America/Kentucky/Monticello",
  "America/Los_Angeles",
  "America/Menominee",
  "America/Metlakatla",
  "America/New_York",
  "America/Nome",
  "America/North_Dakota/Beulah",
  "America/North_Dakota/Center",
  "America/North_Dakota/New_Salem",
  "America/Phoenix",
  "America/Sitka",
  "America/Yakutat",
  "Pacific/Guam",
  "Pacific/Honolulu",
  "Pacific/Pago_Pago",
]);

export function isUsTimeZone(timeZone: string | null | undefined): boolean {
  return !!timeZone && US_TIME_ZONES.has(timeZone);
}

/** True only for an en-US tag (including Unicode extension suffixes). */
export function isUsEnglish(language: string | null | undefined): boolean {
  if (!language) return false;
  try {
    const locale = new Intl.Locale(language);
    return locale.language === "en" && locale.region === "US";
  } catch {
    return language.toLowerCase() === "en-us";
  }
}

export function inferCurrency(input?: { timeZone?: string; language?: string }): Currency {
  const timeZone = input?.timeZone ?? readTimeZone();
  const language = input?.language ?? readLanguage();
  if (isUsTimeZone(timeZone) || isUsEnglish(language)) return "USD";
  return "GBP";
}

export function readSavedCurrency(): Currency | null {
  if (typeof localStorage === "undefined") return null;
  try {
    const value = localStorage.getItem(CURRENCY_STORAGE_KEY);
    if (value === "GBP" || value === "USD") return value;
  } catch {
    // Storage can throw in private mode. Detection still works for this visit.
  }
  return null;
}

export function saveCurrency(currency: Currency): void {
  try {
    localStorage.setItem(CURRENCY_STORAGE_KEY, currency);
  } catch {
    // Keep the in-memory choice even when storage is blocked.
  }
}

export function initialCurrency(): Currency {
  return readSavedCurrency() ?? inferCurrency();
}

function readTimeZone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone ?? "";
  } catch {
    return "";
  }
}

function readLanguage(): string {
  if (typeof navigator === "undefined") return "";
  return navigator.language ?? "";
}
