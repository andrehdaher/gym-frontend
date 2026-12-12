import { useContext } from "react";
import { SettingsContext } from "../context/settingsContext";
import { money, purchase } from "../functions/currency";

export default function useSettings() {
  const settings = useContext(SettingsContext);
  if (!settings) throw new Error("SettingsProvider is missing");
  return settings;
}

export function usePackageOptions(activeOnly = true) {
  const { packages, general } = useSettings();
  return Object.values(packages).filter(plan => !activeOnly || plan.isActive).map(plan => {
    const { price, currency } = purchase(plan, general.currency);
    return { value: plan.id, label: activeOnly ? plan.name + " — " + money(price, currency) : plan.name };
  });
}
