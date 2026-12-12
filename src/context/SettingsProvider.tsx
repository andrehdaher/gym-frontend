import { useState, type ReactNode } from "react";
import { SettingsContext, type SettingsData } from "./settingsContext";
import { initialClub, initialGeneral } from "../constants/settings";
import { subscriptionPackages } from "../constants/subscriptionPackages";

const initialSettings = {
  club: initialClub,
  general: initialGeneral,
  packages: subscriptionPackages,
};

export default function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState(initialSettings);

  const saveSettings: SettingsData["saveSettings"] = (club, general, prices) => {
    setSettings(previous => {
      const updatedPackages = { ...previous.packages };

      for (const plan of Object.values(updatedPackages)) {
        const price = prices?.[plan.id] ?? plan.prices[general.currency];
        if (!price || price < 0) return previous;

        updatedPackages[plan.id] = {
          ...plan,
          prices: { ...plan.prices, [general.currency]: price },
        };
      }

      return { club, general, packages: updatedPackages };
    });
  };

  const updatePackage: SettingsData["updatePackage"] = (id, { name, features, price, currency }) => {
    setSettings(previous => {
      const plan = previous.packages[id];
      const updated = {
        ...plan,
        name,
        features,
        prices: { ...plan.prices, [currency]: price },
      };
      return { ...previous, packages: { ...previous.packages, [id]: updated } };
    });
  };

  const setPackageActive: SettingsData["setPackageActive"] = (id, isActive) => {
    setSettings(previous => {
      const packages = {
        ...previous.packages,
        [id]: { ...previous.packages[id], isActive },
      };
      const hasActivePackage = Object.values(packages).some((plan) => plan.isActive);

      return hasActivePackage ? { ...previous, packages } : previous;
    });
  };

  return (
    <SettingsContext.Provider
      value={{ ...settings, saveSettings, updatePackage, setPackageActive }}
    >
      {children}
    </SettingsContext.Provider>
  );
}
