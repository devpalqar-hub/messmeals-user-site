export const DEFAULT_CURRENCY = "INR";

const CURRENCY_SYMBOLS: Record<string, string> = {
  INR: "₹",
  AED: "AED",
  QAR: "QAR",
  SAR: "SAR",
  OMR: "OMR",
  KWD: "KWD",
  BHD: "BHD",
  USD: "$",
  EUR: "€",
  GBP: "£",
  SGD: "S$",
  MYR: "RM",
  AUD: "A$",
  CAD: "CA$",
};

const FLUSH_CURRENCIES = new Set(["INR", "USD", "EUR", "GBP"]);

export function normalizeCurrencyCode(currency?: string | null): string {
  if (!currency) return DEFAULT_CURRENCY;
  const normalized = currency.trim().toUpperCase();
  return normalized.length > 0 ? normalized : DEFAULT_CURRENCY;
}

export function isFlushCurrency(currency?: string | null): boolean {
  return FLUSH_CURRENCIES.has(normalizeCurrencyCode(currency));
}

/**
 * Returns the currency symbol or code without trailing whitespace (e.g. "₹", "AED", "QAR", "$").
 * Ideal for separate flex/span elements where spacing is controlled by CSS.
 */
export function getCurrencySymbol(currency?: string | null): string {
  const code = normalizeCurrencyCode(currency);
  return CURRENCY_SYMBOLS[code] ?? code;
}

/**
 * Returns the display prefix to prepend directly before a numeric amount:
 * flush symbols like "₹" / "$" have no space; alphabetic codes like "AED " / "QAR " include a space.
 */
export function getCurrencyPrefix(currency?: string | null): string {
  const code = normalizeCurrencyCode(currency);
  const symbol = CURRENCY_SYMBOLS[code] ?? code;
  return FLUSH_CURRENCIES.has(code) ? symbol : `${symbol} `;
}

export function getCurrencyLocale(currency?: string | null): string {
  return normalizeCurrencyCode(currency) === "INR" ? "en-IN" : "en-US";
}

/**
 * Formats a numeric price with the appropriate currency symbol/code and locale grouping
 * (e.g. "₹1,500", "AED 499", "QAR 450").
 */
export function formatMoney(
  value: string | number,
  currency?: string | null
): string {
  const num = Number(value);
  const prefix = getCurrencyPrefix(currency);
  if (Number.isNaN(num)) return `${prefix}${value}`;
  return `${prefix}${num.toLocaleString(getCurrencyLocale(currency))}`;
}
