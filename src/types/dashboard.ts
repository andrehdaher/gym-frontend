import type { LucideIcon } from "lucide-react";

export type StatsCardColor = "dark" | "success" | "warning" | "danger" | "info";

export interface StatsCardData {
  id: string;
  title: string;
  value: number;
  description: string;
  icon: LucideIcon;
  /** Inherit the surrounding direction unless this card needs an override. */
  dir?: "rtl" | "ltr";
  /** Previous month's value, supplied by the dashboard API when available. */
  previousValue?: number | null;
  color: StatsCardColor;
}
