import Button from "./Button";
import { useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { ChevronDown } from "lucide-react";

import type { SelectOption } from "../../types/filters";

interface SelectProps<T extends string> {
  value: T;
  options: SelectOption<T>[];
  onChange: (value: T) => void;
  ariaLabel: string;
  className?: string;
  disabled?: boolean;
}

function Select<T extends string>({
  value,
  options,
  onChange,
  ariaLabel,
  className = "",
  disabled = false,
}: SelectProps<T>) {
  const [isOpen, setIsOpen] = useState(false);

  const menuId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const selectedOption = options.find(
    (option) => option.value === value
  );

  useEffect(() => {
    if (!isOpen) return;

    const selectedIndex = options.findIndex(
      (option) => option.value === value
    );

    optionRefs.current[Math.max(selectedIndex, 0)]?.focus();

    const handlePointerDown = (event: PointerEvent) => {
      if (
        !containerRef.current?.contains(
          event.target as Node
        )
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener(
        "pointerdown",
        handlePointerDown
      );
    };
  }, [isOpen, options, value]);

  const handleMenuKeyDown = (
    event: KeyboardEvent<HTMLDivElement>
  ) => {
    const currentIndex = optionRefs.current.findIndex(
      (option) => option === document.activeElement
    );

    let nextIndex: number;

    if (event.key === "ArrowDown") {
      nextIndex = (currentIndex + 1) % options.length;
    } else if (event.key === "ArrowUp") {
      nextIndex =
        (currentIndex - 1 + options.length) % options.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = options.length - 1;
    } else if (event.key === "Escape") {
      setIsOpen(false);
      triggerRef.current?.focus();
      return;
    } else if (event.key === "Tab") {
      setIsOpen(false);
      return;
    } else {
      return;
    }

    event.preventDefault();
    optionRefs.current[nextIndex]?.focus();
  };

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <Button variant="Tertiary" unstyled
        ref={triggerRef}
        type="button"
        disabled={disabled}
        aria-label={`${ariaLabel}: ${selectedOption?.label ?? ""}`}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={isOpen ? menuId : undefined}
        onClick={() => setIsOpen((previous) => !previous)}
        onKeyDown={(event) => {
          if (
            event.key === "ArrowDown" ||
            event.key === "ArrowUp"
          ) {
            event.preventDefault();
            setIsOpen(true);
          }
        }}
        className="flex h-[52px] w-full items-center
                   justify-between rounded-md border
                   border-border bg-white px-4
                   text-lg font-semibold text-muted
                   outline-none transition-colors
                   hover:border-gray-400
                   focus-visible:border-primary
                   focus-visible:ring-1 focus-visible:ring-primary"
      >
        <span>{selectedOption?.label}</span>

        <ChevronDown
          size={20}
          aria-hidden="true"
          className="text-[#858E88]"
        />
      </Button>

      {isOpen && (
        <div
          id={menuId}
          role="listbox"
          aria-label={ariaLabel}
          onKeyDown={handleMenuKeyDown}
          className="absolute right-0 top-full z-20 mt-1
                     w-[190px] rounded-lg border border-border
                     bg-white py-1 shadow-lg"
        >
          {options.map((option, index) => {
            const Icon = option.icon;

            return (
              <Button variant="Tertiary" size="Small" unstyled
                key={option.value}
                ref={(element) => {
                  optionRefs.current[index] = element;
                }}
                type="button"
                role="option"
                tabIndex={-1}
                aria-selected={option.value === value}
                onClick={() => {
                  onChange(option.value);
                  setIsOpen(false);
                  triggerRef.current?.focus();
                }}
                className={`flex h-12 w-full items-center
                           justify-between px-4 text-base
                           outline-none hover:bg-gray-50
                           focus-visible:bg-gray-50
                           ${option.className ?? "text-heading"}`}
              >
                <span>{option.menuLabel ?? option.label}</span>

                {Icon && (
                  <Icon size={19} aria-hidden="true" />
                )}
              </Button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default Select;
