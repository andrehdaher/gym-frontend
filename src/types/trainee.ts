import type {
  SubscriptionStatus,
  SubscriptionPackage,
} from "./filters";

export interface Trainee {
  id: string;
  name: string;
  phone: string;

  package: Exclude<SubscriptionPackage, "all">;

  status: Exclude<SubscriptionStatus, "all">;

  expiryDate: string;
  startDate?: string;
  history?: { package: Exclude<SubscriptionPackage, "all">; startDate: string; expiryDate: string; price: number }[];
}
