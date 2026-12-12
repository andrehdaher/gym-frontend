import type { Trainee } from "./trainee";

export type CurrencyCode = "USD" | "SYP";
export type PackageId = Trainee["package"];
export type Prices = Record<PackageId, number>;
export interface ClubInformation {
  name: string;
  email: string;
  phone: string;
  address: string;
}
export interface GeneralSettings {
  timezone: "Asia/Damascus" | "Asia/Riyadh" | "Asia/Dubai" | "Asia/Beirut";
  currency: CurrencyCode;
  emailReminders: boolean;
}
export interface SubscriptionPlan {
  id: PackageId;
  name: string;
  prices: Partial<Record<CurrencyCode, number>>;
  features: string[];
  isActive: boolean;
}
export interface PackageUpdate {
  name: string;
  features: string[];
  price: number;
  currency: CurrencyCode;
}
