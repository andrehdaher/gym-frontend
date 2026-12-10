import { useId, useRef, useState } from "react";
import type { ChangeEvent, InputHTMLAttributes, ReactNode } from "react";
import {
  CalendarDays,
  ChevronDown,
  Eye,
  EyeOff,
  Search,
  X,
} from "lucide-react";

export type InputKind =
  | "text"
  | "search"
  | "password"
  | "email"
  | "tel"
  | "textarea"
  | "select"
  | "date";
export interface InputOption {
  value: string;
  label: string;
  disabled?: boolean;
}

type SharedProps = {
  kind?: InputKind;
  id?: string;
  name?: string;
  label?: string;
  ariaLabel?: string;
  helperText?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  dir?: "rtl" | "ltr";
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  className?: string;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  options?: InputOption[];
  rows?: number;
  autoComplete?: string;
  inputMode?: InputHTMLAttributes<HTMLInputElement>["inputMode"];
  min?: string;
  max?: string;
  onBlur?: InputHTMLAttributes<HTMLInputElement>["onBlur"];
};

export default function Input({
  kind = "text",
  id,
  name,
  label,
  ariaLabel,
  helperText,
  error,
  required,
  disabled,
  readOnly,
  dir = "rtl",
  placeholder,
  value,
  defaultValue,
  onChange,
  className = "",
  leadingIcon,
  trailingIcon,
  options = [],
  rows = 3,
  autoComplete,
  inputMode,
  min,
  max,
  onBlur,
}: SharedProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const hintId = `${fieldId}-hint`;
  const errorId = `${fieldId}-error`;
  const dateRef = useRef<HTMLInputElement>(null);
  const [visible, setVisible] = useState(false);
  const [internalValue, setInternalValue] = useState(defaultValue ?? "");
  const currentValue = value ?? internalValue;
  const update = (next: string) => {
    if (value === undefined) setInternalValue(next);
    onChange?.(next);
  };
  const description =
    [helperText && hintId, error && errorId].filter(Boolean).join(" ") ||
    undefined;
  const controlClass = `min-w-0 w-full rounded-md border px-3 text-sm text-heading bg-white outline-none transition-colors placeholder:text-muted
    hover:border-[#8C98A8] focus:border-primary focus:ring-1 focus:ring-primary
    disabled:cursor-not-allowed disabled:bg-[#EFF0F2] disabled:text-muted read-only:bg-[#EFF0F2]
    ${error ? "border-danger focus:border-danger focus:ring-danger" : "border-border"}
    ${kind === "textarea" ? "min-h-24 py-2" : "h-10"}
    ${leadingIcon || kind === "search" ? "ps-10" : ""} ${trailingIcon || kind === "password" || kind === "date" || kind === "select" || (kind === "search" && currentValue) ? "pe-10" : ""}`;
  const common = {
    id: fieldId,
    name,
    disabled,
    required,
    readOnly,
    placeholder,
    dir,
    "aria-label": ariaLabel,
    "aria-invalid": Boolean(error),
    "aria-describedby": description,
    className: controlClass,
  };
  const iconClass = "absolute top-1/2 -translate-y-1/2 text-muted";

  return (
    <div className={`min-w-0 ${className}`} dir={dir}>
      {label && (
        <label
          htmlFor={fieldId}
          className="mb-2 block text-[13px] font-medium leading-5 text-heading"
        >
          {label}
          {required && (
            <span className="ms-1 text-danger" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}
      <div className="relative">
        {leadingIcon && (
          <span
            className={`${iconClass} inset-s-3 pointer-events-none`}
            aria-hidden="true"
          >
            {leadingIcon}
          </span>
        )}
        {kind === "textarea" ? (
          <textarea
            {...common}
            rows={rows}
            value={value}
            defaultValue={defaultValue}
            onChange={(event: ChangeEvent<HTMLTextAreaElement>) =>
              update(event.target.value)
            }
          />
        ) : kind === "select" ? (
          <select
            {...common}
            value={value}
            defaultValue={defaultValue}
            onChange={(event) => update(event.target.value)}
            className={`${controlClass} appearance-none pe-10`}
          >
            {placeholder && <option value="">{placeholder}</option>}
            {options.map((option) => (
              <option
                key={option.value}
                value={option.value}
                disabled={option.disabled}
              >
                {option.label}
              </option>
            ))}
          </select>
        ) : (
          <input
            {...common}
            ref={dateRef}
            type={kind === "password" ? (visible ? "text" : "password") : kind}
            value={value}
            defaultValue={defaultValue}
            autoComplete={autoComplete}
            inputMode={inputMode}
            min={min}
            max={max}
            onBlur={onBlur}
            onChange={(event) => update(event.target.value)}
          />
        )}
        {kind === "search" && !leadingIcon && (
          <Search
            size={18}
            className={`${iconClass} inset-s-3 pointer-events-none`}
            aria-hidden="true"
          />
        )}
        {kind === "search" && currentValue && !disabled && !readOnly && (
          <button
            type="button"
            onClick={() => update("")}
            className={`${iconClass} inset-e-2 rounded p-1 focus-visible:outline-2 focus-visible:outline-primary`}
            aria-label="مسح البحث"
          >
            <X size={18} />
          </button>
        )}
        {kind === "password" && (
          <button
            type="button"
            disabled={disabled}
            onClick={() => setVisible(!visible)}
            className={`${iconClass} inset-e-2 rounded p-1 focus-visible:outline-2 focus-visible:outline-primary`}
            aria-label={visible ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
          >
            {visible ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
        {kind === "date" && !readOnly && (
          <button
            type="button"
            disabled={disabled}
            onClick={() => dateRef.current?.showPicker?.()}
            className={`${iconClass} inset-e-2 rounded p-1 focus-visible:outline-2 focus-visible:outline-primary`}
            aria-label="اختيار التاريخ"
          >
            <CalendarDays size={18} />
          </button>
        )}
        {kind === "date" && readOnly && (
          <CalendarDays
            size={18}
            className={`${iconClass} inset-e-3 pointer-events-none`}
            aria-hidden="true"
          />
        )}
        {kind === "select" && (
          <ChevronDown
            size={18}
            className={`${iconClass} inset-e-3 pointer-events-none`}
            aria-hidden="true"
          />
        )}
        {trailingIcon && (
          <span
            className={`${iconClass} inset-e-3 pointer-events-none`}
            aria-hidden="true"
          >
            {trailingIcon}
          </span>
        )}
      </div>
      {helperText && (
        <p id={hintId} className="mt-2 text-xs leading-5 text-muted">
          {helperText}
        </p>
      )}
      {error && (
        <p
          id={errorId}
          role="alert"
          className="mt-2 text-xs leading-5 text-danger"
        >
          {error}
        </p>
      )}
    </div>
  );
}
