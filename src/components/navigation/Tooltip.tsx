import { cloneElement, useId } from "react";
import type { ReactElement } from "react";

export interface TooltipProps { label: string; children: ReactElement<{ "aria-describedby"?: string }>; direction?: "rtl" | "ltr"; className?: string }

export default function Tooltip({ label, children, direction, className = "" }: TooltipProps) {
  const id = useId();
  return <span dir={direction} className={`group relative inline-flex ${className}`}>{cloneElement(children, { "aria-describedby": [children.props["aria-describedby"], id].filter(Boolean).join(" ") })}<span id={id} role="tooltip" className="pointer-events-none absolute bottom-full left-1/2 z-50 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-heading px-3 py-2 text-xs leading-4 text-text-inverse opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">{label}</span></span>;
}
