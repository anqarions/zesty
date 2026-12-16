export interface CurrencyOption {
  code: string;
  name: string;
  symbol: string;
  flag: string;
  fallbackRate: number;
  decimals: number;
}

export interface ShippingCountry {
  code: string;
  name: string;
  flag: string;
  defaultCity: string;
  currencyCode: string;
}

export const CURRENCIES: CurrencyOption[] = [
  { code: "USD", name: "US Dollar", symbol: "$", flag: "🇺🇸", fallbackRate: 1, decimals: 2 },
  { code: "BDT", name: "Bangladeshi Taka", symbol: "৳", flag: "🇧🇩", fallbackRate: 119.5, decimals: 0 },
  { code: "JPY", name: "Japanese Yen", symbol: "¥", flag: "🇯🇵", fallbackRate: 153.2, decimals: 0 },
  { code: "INR", name: "Indian Rupee", symbol: "₹", flag: "🇮🇳", fallbackRate: 84.5, decimals: 0 },
  { code: "EUR", name: "Euro", symbol: "€", flag: "🇪🇺", fallbackRate: 0.94, decimals: 2 },
  { code: "GBP", name: "British Pound", symbol: "£", flag: "🇬🇧", fallbackRate: 0.79, decimals: 2 },
  { code: "CAD", name: "Canadian Dollar", symbol: "C$", flag: "🇨🇦", fallbackRate: 1.4, decimals: 2 },
  { code: "AUD", name: "Australian Dollar", symbol: "A$", flag: "🇦🇺", fallbackRate: 1.54, decimals: 2 },
  { code: "SGD", name: "Singapore Dollar", symbol: "S$", flag: "🇸🇬", fallbackRate: 1.34, decimals: 2 },
  { code: "AED", name: "UAE Dirham", symbol: "د.إ", flag: "🇦🇪", fallbackRate: 3.67, decimals: 2 },
  { code: "SAR", name: "Saudi Riyal", symbol: "﷼", flag: "🇸🇦", fallbackRate: 3.75, decimals: 2 },
  { code: "MYR", name: "Malaysian Ringgit", symbol: "RM", flag: "🇲🇾", fallbackRate: 4.46, decimals: 2 },
  { code: "KRW", name: "South Korean Won", symbol: "₩", flag: "🇰🇷", fallbackRate: 1395, decimals: 0 },
  { code: "CNY", name: "Chinese Yuan", symbol: "¥", flag: "🇨🇳", fallbackRate: 7.24, decimals: 2 },
  { code: "CHF", name: "Swiss Franc", symbol: "CHF ", flag: "🇨🇭", fallbackRate: 0.88, decimals: 2 },
];

export const SHIPPING_COUNTRIES: ShippingCountry[] = [
  { code: "BD", name: "Bangladesh", flag: "🇧🇩", defaultCity: "Dhaka, 1205", currencyCode: "BDT" },
  { code: "US", name: "United States", flag: "🇺🇸", defaultCity: "Brooklyn, 11201", currencyCode: "USD" },
  { code: "GB", name: "United Kingdom", flag: "🇬🇧", defaultCity: "London, SW1A", currencyCode: "GBP" },
  { code: "CA", name: "Canada", flag: "🇨🇦", defaultCity: "Toronto, M5V", currencyCode: "CAD" },
  { code: "AE", name: "United Arab Emirates", flag: "🇦🇪", defaultCity: "Dubai, UAE", currencyCode: "AED" },
  { code: "IN", name: "India", flag: "🇮🇳", defaultCity: "Mumbai, 400001", currencyCode: "INR" },
  { code: "JP", name: "Japan", flag: "🇯🇵", defaultCity: "Tokyo, 100-0001", currencyCode: "JPY" },
];

const CACHE_KEY = "zzestybd-fx-rates-v1";
const CACHE_TTL = 60 * 60 * 1000;

export function getFallbackRates(): Record<string, number> {
  const map: Record<string, number> = {};
  for (const c of CURRENCIES) map[c.code] = c.fallbackRate;
  return map;
}

export async function fetchLiveRates(): Promise<{ rates: Record<string, number>; isLive: boolean }> {
  try {
    const cachedRaw = localStorage.getItem(CACHE_KEY);
    if (cachedRaw) {
      const cached = JSON.parse(cachedRaw) as { timestamp: number; rates: Record<string, number> };
      if (Date.now() - cached.timestamp < CACHE_TTL && cached.rates?.BDT) {
        return { rates: cached.rates, isLive: true };
      }
    }
  } catch {
    // ignore storage errors
  }

  try {
    const res = await fetch("https://open.er-api.com/v6/latest/USD");
    if (!res.ok) throw new Error("FX fetch failed");
    const data = (await res.json()) as { rates?: Record<string, number> };
    if (data.rates && typeof data.rates.BDT === "number") {
      const merged = { ...getFallbackRates(), ...data.rates };
      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify({ timestamp: Date.now(), rates: merged }));
      } catch {
        // ignore
      }
      return { rates: merged, isLive: true };
    }
  } catch {
    // fall back gracefully
  }

  return { rates: getFallbackRates(), isLive: false };
}

export function getCurrencyOption(code: string): CurrencyOption {
  return CURRENCIES.find((c) => c.code === code) ?? CURRENCIES[0];
}

export function formatMoney(
  usdAmount: number,
  currencyCode: string,
  rates: Record<string, number>,
  forceExact = false,
): string {
  const opt = getCurrencyOption(currencyCode);
  const rate = rates[opt.code] ?? opt.fallbackRate;
  const converted = usdAmount * rate;

  if (opt.decimals === 0) {
    const rounded = Math.round(converted);
    return `${opt.symbol}${rounded.toLocaleString("en-US")}`;
  }

  const isWhole = Math.abs(converted - Math.round(converted)) < 0.005;
  const formatted =
    !forceExact && isWhole
      ? Math.round(converted).toLocaleString("en-US")
      : converted.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return `${opt.symbol}${formatted}`;
}
