import type { GeneralSettings } from "../types/settings";

export const initialClub = { name: "نادي بالس الرياضي", email: "name@example.com", phone: "0945555555", address: "المدينة، الشارع" };
export const initialGeneral: GeneralSettings = { timezone: "Asia/Damascus", currency: "USD", emailReminders: true };
export const zones = [
  { value: "Asia/Damascus", label: "دمشق" },
  { value: "Asia/Riyadh", label: "الرياض" },
  { value: "Asia/Dubai", label: "دبي" },
  { value: "Asia/Beirut", label: "بيروت" },
];
export const currencies = [
  { value: "USD", label: "USD — دولار أمريكي" },
  { value: "SYP", label: "SYP — ليرة سورية" },
];
