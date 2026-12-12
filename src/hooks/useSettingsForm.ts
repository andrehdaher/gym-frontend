import { useState } from "react";
import useSettings from "./useSettings";
import { useToast } from "../components/common/Toast";
import { validatePersonalData } from "../functions/trainees";
import type { CurrencyCode, Prices } from "../types/settings";

export default function useSettingsForm() {
  const { club, general, packages, saveSettings } = useSettings();
  const { showToast } = useToast();
  const [editing, setEditing] = useState(false);
  const [info, setInfo] = useState(club);
  const [preferences, setPreferences] = useState(general);
  const [pending, setPending] = useState<CurrencyCode>();
  const [prices, setPrices] = useState<Prices>();

  const { data, phoneError } = validatePersonalData(info.name, info.phone);
  const normalized = {
    ...data,
    address: info.address.trim(),
    email: info.email.trim(),
  };
  const errors = {
    name: data.name ? undefined : "يرجى إدخال اسم النادي",
    phone: phoneError,
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized.email) ? undefined : "يرجى إدخال بريد إلكتروني صحيح",
  };

  const clubChanged = normalized.name !== club.name ||
    normalized.email !== club.email ||
    normalized.phone !== club.phone ||
    normalized.address !== club.address;
  const preferencesChanged = preferences.currency !== general.currency ||
    preferences.timezone !== general.timezone ||
    preferences.emailReminders !== general.emailReminders;
  const dirty = editing && (clubChanged || preferencesChanged);
  const canSave = dirty && !Object.values(errors).some(Boolean);

  function chooseCurrency(currency: CurrencyCode) {
    const hasMissingPrice = Object.values(packages).some((plan) => !plan.prices[currency]);

    if (hasMissingPrice) {
      setPending(currency);
    } else {
      setPrices(undefined);
      setPreferences({ ...preferences, currency });
    }
  }

  function save() {
    if (!canSave) return;
    saveSettings(normalized, preferences, prices);
    setInfo(normalized);
    setPrices(undefined);
    setEditing(false);
    showToast({ tone: "success", title: "تم حفظ الإعدادات بنجاح" });
  }

  return {
    info,
    setInfo,
    preferences,
    setPreferences,
    editing,
    dirty,
    errors,
    pending,
    canSave,
    save,
    chooseCurrency,
    edit: () => setEditing(true),
    cancelPrices: () => setPending(undefined),
    acceptPrices: (values: Prices) => {
      if (!pending) return;
      setPrices(values);
      setPreferences({ ...preferences, currency: pending });
      setPending(undefined);
    },
  };
}
