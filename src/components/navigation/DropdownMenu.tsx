import { useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent, ReactNode } from "react";

export interface DropdownItem { id: string; label: string; icon?: ReactNode; onSelect: () => void; disabled?: boolean; destructive?: boolean }
export interface DropdownMenuProps { trigger: ReactNode; items: DropdownItem[]; direction?: "rtl" | "ltr"; className?: string; ariaLabel?: string }

export function DropdownMenuItem({ item, onSelect, focused }: { item: DropdownItem; onSelect: () => void; focused?: boolean }) {
  return <button type="button" role="menuitem" tabIndex={focused ? 0 : -1} disabled={item.disabled} onClick={onSelect} className={`flex h-10 w-full items-center gap-3 rounded px-3 text-start text-sm leading-5 outline-none focus:bg-primary focus:text-text-inverse ${item.disabled ? "cursor-not-allowed text-text-disabled" : item.destructive ? "text-rust hover:bg-primary hover:text-text-inverse" : "text-heading hover:bg-primary hover:text-text-inverse"}`}><span className="shrink-0" aria-hidden="true">{item.icon}</span><span className="truncate">{item.label}</span></button>;
}

export default function DropdownMenu({ trigger, items, direction, className = "", ariaLabel = "فتح القائمة" }: DropdownMenuProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const enabledIndexes = items.flatMap((item, index) => item.disabled ? [] : [index]);
  const focusItem = (index: number) => { itemRefs.current[index]?.focus(); };
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => { if (!rootRef.current?.contains(event.target as Node)) setOpen(false); };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);
  const onMenuKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") { event.preventDefault(); setOpen(false); triggerRef.current?.focus(); return; }
    if (event.key === "Tab") { setOpen(false); return; }
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key) || !enabledIndexes.length) return;
    event.preventDefault();
    const current = itemRefs.current.findIndex((node) => node === document.activeElement);
    const position = enabledIndexes.indexOf(current);
    const next = event.key === "Home" ? enabledIndexes[0] : event.key === "End" ? enabledIndexes.at(-1)! : event.key === "ArrowDown" ? enabledIndexes[(position + 1) % enabledIndexes.length] : enabledIndexes[(position - 1 + enabledIndexes.length) % enabledIndexes.length];
    focusItem(next);
  };
  return <div ref={rootRef} dir={direction} className={`relative inline-block ${className}`}><button ref={triggerRef} type="button" aria-label={ariaLabel} aria-haspopup="menu" aria-expanded={open} aria-controls={open ? id : undefined} onClick={() => { setOpen(!open); if (!open) requestAnimationFrame(() => focusItem(enabledIndexes[0])); }} onKeyDown={(event) => { if ((event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") && !open) { event.preventDefault(); setOpen(true); requestAnimationFrame(() => focusItem(enabledIndexes[0])); } }} className="rounded-md focus-visible:outline-2 focus-visible:outline-rust">{trigger}</button>{open && <div id={id} role="menu" onKeyDown={onMenuKeyDown} className="absolute end-0 z-50 mt-2 min-w-40 rounded-lg border border-border bg-surface p-1 shadow-lg">{items.map((item, index) => <div key={item.id} ref={(node) => { itemRefs.current[index] = node?.querySelector("button") ?? null; }}><DropdownMenuItem item={item} focused={index === enabledIndexes[0]} onSelect={() => { item.onSelect(); setOpen(false); triggerRef.current?.focus(); }} /></div>)}</div>}</div>;
}
