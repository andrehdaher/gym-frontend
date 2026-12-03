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
}
