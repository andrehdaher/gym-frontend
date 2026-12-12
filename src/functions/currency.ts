import type { CurrencyCode, SubscriptionPlan } from "../types/settings";

export function parsePrice(input: string, currency: CurrencyCode) {
  const normalized = input.trim().replace(/[٠-٩]/g, digit => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit))).replace("٫", ".");
  const pattern = currency === "USD" ? /^\d+(\.\d{1,2})?$/ : /^\d+$/;
  const value = Number(normalized);
  return pattern.test(normalized) && value > 0 && value <= Number.MAX_SAFE_INTEGER / 100 ? value : undefined;
}

export function money(price: number, currency: CurrencyCode) {
  const amount = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(price);
  return currency === "USD" ? "$" + amount : amount + " ل.س";
}

export function purchase(plan: SubscriptionPlan, currency: CurrencyCode) {
  const price = plan.prices[currency];
  if (!price) throw new Error("سعر الباقة غير متوفر");
  return { packageName: plan.name, price, currency };
}
