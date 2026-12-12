import type { ReactNode } from "react";
import { NavLink } from "react-router";

export interface NavigationItemProps {
  label: string;
  icon?: ReactNode;
  to?: string;
  onClick?: () => void;
  disabled?: boolean;
  active?: boolean;
  direction?: "rtl" | "ltr";
  className?: string;
}

export default function NavigationItem({ label, icon, to, onClick, disabled = false, active = false, direction, className = "" }: NavigationItemProps) {
  const classes = (selected: boolean) => `flex h-10 w-full items-center gap-3 rounded-md px-3 text-[13px] font-medium leading-5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rust ${disabled ? "cursor-not-allowed text-text-disabled" : selected ? "bg-primary text-text-inverse" : "text-muted hover:bg-surface-subtle"} ${className}`;
  const content = <>{icon && <span className="shrink-0" aria-hidden="true">{icon}</span>}<span className="min-w-0 truncate">{label}</span></>;
  if (to && !disabled) return <NavLink to={to} dir={direction} className={({ isActive }) => classes(isActive || active)}>{content}</NavLink>;
  return <button type="button" dir={direction} className={classes(active)} disabled={disabled} onClick={onClick}>{content}</button>;
}
