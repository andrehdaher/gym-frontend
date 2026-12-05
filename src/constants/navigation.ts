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
    title: "المتدربين و الاشتراكات",
    path: "/trainees",
    icon: Users,
  },
  {
    title: "الإعدادات",
    path: "/settings",
    icon: Settings,
  },
];