import { useId, useRef, useState } from "react";
import type { ReactNode, KeyboardEvent } from "react";

export interface TabItem {
  id: string;
  label: string;
  content: ReactNode;
  disabled?: boolean;
}

export interface TabsProps {
  items: TabItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  direction?: "rtl" | "ltr";
  className?: string;
}

export default function Tabs({ items, value, defaultValue, onValueChange, direction, className = "" }: TabsProps) {
  const generatedId = useId();
  const [internalValue, setInternalValue] = useState(defaultValue ?? items.find((item) => !item.disabled)?.id);
  const selected = value ?? internalValue;
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const select = (id: string) => {
    if (value === undefined) setInternalValue(id);
    onValueChange?.(id);
  };
  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, id: string) => {
    const enabled = items.filter((item) => !item.disabled);
    const index = enabled.findIndex((item) => item.id === id);
    const dir = direction ?? (event.currentTarget.closest("[dir]")?.getAttribute("dir") === "ltr" ? "ltr" : "rtl");
    const step = event.key === "ArrowRight" ? (dir === "rtl" ? -1 : 1) : event.key === "ArrowLeft" ? (dir === "rtl" ? 1 : -1) : 0;
    const next = event.key === "Home"
      ? enabled[0]
      : event.key === "End"
        ? enabled.at(-1)
        : step ? enabled[(index + step + enabled.length) % enabled.length] : undefined;

    if (next) {
      event.preventDefault();
      select(next.id);
      refs.current[next.id]?.focus();
    }
  };

  return (
    <div dir={direction} className={className}>
      <div role="tablist" className="flex border-b border-border">
        {items.map((item) => (
          <button
            key={item.id}
            ref={(node) => { refs.current[item.id] = node; }}
            type="button"
            role="tab"
            id={`${generatedId}-${item.id}-tab`}
            aria-controls={`${generatedId}-${item.id}-panel`}
            aria-selected={selected === item.id}
            disabled={item.disabled}
            tabIndex={selected === item.id ? 0 : -1}
            onClick={() => select(item.id)}
            onKeyDown={(event) => onKeyDown(event, item.id)}
            className={`px-4 py-3 text-[13px] font-medium leading-5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-rust ${item.disabled ? "cursor-not-allowed text-text-disabled" : selected === item.id ? "border-b border-rust text-rust" : "text-muted hover:text-heading"}`}
          >
            {item.label}
          </button>
        ))}
      </div>
      {items.map((item) => (
        <div
          key={item.id}
          role="tabpanel"
          id={`${generatedId}-${item.id}-panel`}
          aria-labelledby={`${generatedId}-${item.id}-tab`}
          hidden={selected !== item.id}
          tabIndex={0}
        >
          {item.content}
        </div>
      ))}
    </div>
  );
}
