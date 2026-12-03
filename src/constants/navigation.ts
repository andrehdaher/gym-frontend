import {
  LayoutDashboard,
  Users,
  Settings,
} from "lucide-react";

export const navigationItems = [
  {
    title: "نظرة عامة",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "المتدربون والاشتراكات",
    path: "/trainees",
    icon: Users,
  },
  {
    title: "الإعدادات",
    path: "/settings",
    icon: Settings,
  },
];