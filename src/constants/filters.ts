import { CircleCheck, CreditCard, TriangleAlert } from "lucide-react";

import type {
  SelectOption,
  SubscriptionStatus,
  SubscriptionPackage,
  DashboardFiltersData,
} from "../types/filters";

export const statusOptions: SelectOption<SubscriptionStatus>[] = [
  { label: "جميع الحالات", menuLabel: "الجميع", value: "all" },
  {
    label: "فعال",
    value: "active",
    icon: CircleCheck,
    className: "text-success",
  },
  {
    label: "قريب من الانتهاء",
    value: "expiring",
    icon: TriangleAlert,
    className: "text-warning",
  },
  {
    label: "منتهي",
    value: "expired",
    icon: CreditCard,
    className: "text-danger",
  },
];

export const packageOptions: SelectOption<SubscriptionPackage>[] = [
  { label: "جميع الباقات", menuLabel: "الجميع", value: "all" },
  { label: "باقة شهرية", value: "monthly" },
  { label: "باقة نصف سنوية", value: "semiAnnual" },
  { label: "باقة سنوية", value: "annual" },
];

export const defaultDashboardFilters: DashboardFiltersData = {
  search: "",
  status: "all",
  package: "all",
};
