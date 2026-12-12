import type { CurrencyCode } from "./settings";
import type { SubscriptionStatus, SubscriptionPackage } from "./filters";

export type TraineePersonalData = Pick<Trainee, "name" | "phone">;

export interface SubscriptionHistoryEntry {
  id: string;
  traineeId: string;
  package: Trainee["package"];
  price: number;
  currency: CurrencyCode;
  packageName: string;
  startDate: string;
  expiryDate: string;
}

export interface Trainee {
  id: string;
  name: string;
  phone: string;

  package: Exclude<SubscriptionPackage, "all">;
  status: Exclude<SubscriptionStatus, "all">;

  expiryDate: string;
  startDate?: string;
  purchase?: Pick<SubscriptionHistoryEntry, "packageName" | "price" | "currency">;
  createdAt?: string;
}

export type NewTrainee = Omit<Trainee, "id" | "purchase"> & {
  startDate: string;
  createdAt: string;
};
