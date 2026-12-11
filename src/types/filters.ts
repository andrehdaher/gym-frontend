import type { LucideIcon } from "lucide-react";

export type SubscriptionStatus = "all" | "active" | "expiring" | "expired";

export type SubscriptionPackage = "all" | "monthly" | "semiAnnual" | "annual";

export interface SelectOption<T extends string = string> {
  label: string;
  value: T;
  menuLabel?: string;
  disabled?: boolean;
  icon?: LucideIcon;
  className?: string;
}

export interface DashboardFiltersData {
  search: string;
  status: SubscriptionStatus;
  package: SubscriptionPackage;
}
