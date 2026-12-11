import {
  Users,
  CircleCheck,
  TriangleAlert,
  CircleX,
  UserRound,
} from "lucide-react";
import type { StatsCardData } from "../types/dashboard";

export const dashboardStats: Omit<StatsCardData, "value" | "previousValue">[] =
  [
    {
      id: "total-trainees",
      title: "عدد المتدربين",
      description: "جميع المتدربين المسجلين",
      icon: Users,
      color: "dark",
    },
    {
      id: "active-trainees",
      title: "المتدربون الفعالون",
      description: "يشمل قريبة الانتهاء",
      icon: CircleCheck,
      color: "success",
    },
    {
      id: "expiring-subscriptions",
      title: "قريبة الانتهاء",
      description: "خلال ٧ أيام",
      icon: TriangleAlert,
      color: "warning",
    },
    {
      id: "expired-subscriptions",
      title: "الاشتراكات المنتهية",
      description: "تحتاج إلى تجديد",
      icon: CircleX,
      color: "danger",
    },
    {
      id: "new-trainees",
      title: "المتدربون الجدد",
      description: "خلال هذا الشهر",
      icon: UserRound,
      color: "info",
    },
  ];
