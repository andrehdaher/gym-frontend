import {
  UsersRound,
  CircleCheck,
  TriangleAlert,
  CircleX,
  UserRoundPlus,
} from "lucide-react";

import type { StatsCardData } from "../types/dashboard";

export const dashboardStats: StatsCardData[] = [
  {
    id: "total-trainees",
    title: "عدد المتدربين",
    value: 150,
    description: "جميع المتدربين المسجلين",
    icon: UsersRound,
    color: "dark",
  },
  {
    id: "active-trainees",
    title: "المتدربون الفعالون",
    value: 24,
    description: "يشمل قريبة الانتهاء",
    icon: CircleCheck,
    color: "success",
  },
  {
    id: "expiring-subscriptions",
    title: "قريبة الانتهاء",
    value: 4,
    description: "خلال 7 أيام",
    icon: TriangleAlert,
    color: "warning",
  },
  {
    id: "expired-subscriptions",
    title: "الاشتراكات المنتهية",
    value: 12,
    description: "تحتاج إلى تجديد",
    icon: CircleX,
    color: "danger",
  },
  {
    id: "new-trainees",
    title: "المتدربون الجدد",
    value: 32,
    description: "خلال هذا الشهر",
    icon: UserRoundPlus,
    color: "info",
  },
];
