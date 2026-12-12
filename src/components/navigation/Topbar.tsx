import type { ReactNode } from "react";

export interface TopbarProps { title?: string; action?: ReactNode; direction?: "rtl" | "ltr"; className?: string }

export default function Topbar({ title = "نادي index", action, direction, className = "" }: TopbarProps) {
  return <header dir={direction} className={`flex h-18 shrink-0 items-center gap-4 border-b border-border bg-white px-4 md:px-8 ${className}`}>{action}<span className="truncate text-[13px] font-medium leading-5 text-heading">{title}</span></header>;
}
