import { createContext } from "react";
import type { ClubInformation, GeneralSettings, PackageId, PackageUpdate, Prices, SubscriptionPlan } from "../types/settings";

export interface SettingsData {
  club: ClubInformation;
  general: GeneralSettings;
  packages: Record<PackageId, SubscriptionPlan>;
  saveSettings: (club: ClubInformation, general: GeneralSettings, prices?: Prices) => void;
  updatePackage: (id: PackageId, data: PackageUpdate) => void;
  setPackageActive: (id: PackageId, active: boolean) => void;
}
export const SettingsContext = createContext<SettingsData | null>(null);
