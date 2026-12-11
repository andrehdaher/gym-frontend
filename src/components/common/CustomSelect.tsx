import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import type { SelectOption } from "../../types/filters";

interface Props {
  value?: string;
  options: SelectOption[];
  onChange?: (value: string) => void;
  ariaLabel?: string;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  id?: string;
  name?: string;
  className?: string;
}

export default function CustomSelect({ value = "", options, onChange, ariaLabel, placeholder, disabled, required, id, name, className = "" }: Props) {
  const [open, setOpen] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const generatedId = useId();
  const menuId = `${generatedId}-menu`;
  const selectedIndex = options.findIndex((option) => option.value === value);
  const selected = options[selectedIndex];

  useEffect(() => {
    if (!open) return;
    const closeOutside = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [open]);

  const openMenu = (index = selectedIndex) => {
    const next = Math.max(0, index);
    setFocusedIndex(next);
    setOpen(true);
    requestAnimationFrame(() => optionRefs.current[next]?.focus());
  };

  const choose = (next: string) => {
    onChange?.(next);
    setOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <div ref={rootRef} className={`relative min-w-0 ${className}`} dir="rtl">
      {name && <input type="hidden" name={name} value={value} />}
      <button
        id={id}
        ref={triggerRef}
        type="button"
        disabled={disabled}
        aria-label={ariaLabel}
        aria-required={required || undefined}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => open ? setOpen(false) : openMenu()}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            openMenu(event.key === "ArrowDown" ? 0 : options.length - 1);
          }
        }}
        className="flex h-11 w-full items-center justify-between rounded-md border border-border bg-white px-3 text-sm text-heading outline-none transition-colors hover:border-border-strong focus-visible:border-primary focus-visible:ring-1 focus-visible:ring-primary disabled:cursor-not-allowed disabled:bg-[#EFF0F2]"
      >
        <span>{selected?.label ?? placeholder}</span>
        <ChevronDown size={18} className="text-muted" aria-hidden="true" />
      </button>
      {open && (
        <div
          id={menuId}
          role="listbox"
          aria-label={ariaLabel}
          className="absolute top-full right-0 z-30 mt-1 min-w-full overflow-hidden rounded-lg border border-border bg-white py-1 shadow-lg"
          onKeyDown={(event) => {
            if (event.key === "Escape" || event.key === "Tab") {
              setOpen(false);
              if (event.key === "Escape") {
                event.preventDefault();
                triggerRef.current?.focus();
              }
            } else if (event.key === "ArrowDown" || event.key === "ArrowUp" || event.key === "Home" || event.key === "End") {
              event.preventDefault();
              const next = event.key === "Home" ? 0 : event.key === "End" ? options.length - 1 : (focusedIndex + (event.key === "ArrowDown" ? 1 : -1) + options.length) % options.length;
              setFocusedIndex(next);
              optionRefs.current[next]?.focus();
            }
          }}
        >
          {options.map((option, index) => {
            const Icon = option.icon;
            return (
              <button
                key={option.value}
                ref={(node) => { optionRefs.current[index] = node; }}
                type="button"
                disabled={option.disabled}
                role="option"
                aria-selected={value === option.value}
                tabIndex={index === focusedIndex ? 0 : -1}
                onFocus={() => setFocusedIndex(index)}
                onClick={() => choose(option.value)}
                className={`flex w-full items-center gap-2 whitespace-nowrap px-4 py-2.5 text-right text-sm hover:bg-surface-subtle focus:bg-surface-subtle focus:outline-none ${option.className ?? "text-heading"}`}
              >
                {Icon && <Icon size={18} aria-hidden="true" />}
                <span>{option.menuLabel ?? option.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
