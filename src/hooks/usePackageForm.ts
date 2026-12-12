import { useState } from "react";
import type { SubscriptionPlan } from "../types/settings";
import { parsePrice, purchase } from "../functions/currency";
import useSettings from "./useSettings";
import { useToast } from "../components/common/Toast";

const normalizeText = (value: string) => value.trim().replace(/\s+/g, " ");

export default function usePackageForm(plan: SubscriptionPlan, onClose: () => void) {
  const { general: { currency }, packages, updatePackage } = useSettings();
  const { showToast } = useToast();
  const original = purchase(plan, currency);
  const [name, setName] = useState(plan.name);
  const [amount, setAmount] = useState(String(original.price));
  const [features, setFeatures] = useState(plan.features);
  const [text, setText] = useState("");
  const price = parsePrice(amount, currency);
  const feature = normalizeText(text);
  const featureError = features.includes(feature) ? "هذه الميزة موجودة بالفعل" : undefined;
  const normalizedName = normalizeText(name);
  const nameAlreadyExists = Object.values(packages).some(
    (other) => other.id !== plan.id && other.name === normalizedName,
  );
  const nameError = !normalizedName
    ? "اسم الباقة مطلوب"
    : nameAlreadyExists ? "اسم الباقة مستخدم بالفعل" : undefined;
  const priceError = price ? undefined : currency === "USD" ? "أدخل سعرًا موجبًا بمنزلتين عشريتين كحد أقصى" : "أدخل عددًا صحيحًا موجبًا";
  const featuresChanged = features.length !== plan.features.length ||
    features.some((value, index) => plan.features[index] !== value);
  const dirty = normalizedName !== plan.name || price !== original.price || featuresChanged;
  const canSave = dirty && !nameError && !!price && !feature;

  function add() {
    if (!feature || featureError || features.length >= 6) return;
    setFeatures([...features, feature]);
    setText("");
  }

  function save() {
    if (!canSave || !price) return;
    updatePackage(plan.id, { name: normalizedName, price, features, currency });
    showToast({ tone: "success", title: "تم تعديل بيانات الباقة بنجاح", description: "تم تحديث " + normalizedName });
    onClose();
  }

  return {
    name, setName, amount, setAmount, features, text, setText, currency, nameError, priceError, featureError,
    dirty: dirty || !!feature, canSave, save, add,
    remove: (value: string) => { if (features.length > 1) setFeatures(features.filter(item => item !== value)); },
  };
}
