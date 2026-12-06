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
  createdAt?: string;
}

export type NewTrainee = Omit<Trainee, "id"> & {
  startDate: string;
  createdAt: string;
};