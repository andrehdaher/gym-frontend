import { useId } from "react";
import type { InputHTMLAttributes } from "react";
import { Check, Minus } from "lucide-react";

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "onChange"> & {
  type?: "checkbox" | "radio" | "switch";
  label?: string;
  indeterminate?: boolean;
  appearance?: "default" | "surface";
  onChange?: (checked: boolean) => void;
};

export default function FormChoice({ type = "checkbox", label, indeterminate = false, appearance = "default", onChange, className = "", id, disabled, checked, ...props }: Props) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  return (
    <label htmlFor={fieldId} className={`group inline-flex w-fit items-center gap-2 text-sm leading-5 ${disabled ? "cursor-not-allowed text-text-disabled opacity-50" : "cursor-pointer text-heading"} ${className}`}>
      <input
        {...props}
        id={fieldId}
        ref={(node) => { if (node) node.indeterminate = indeterminate; }}
        type={type === "switch" ? "checkbox" : type}
        role={type === "switch" ? "switch" : undefined}
        checked={checked}
        disabled={disabled}
        aria-label={props["aria-label"] ?? (label ? undefined : "اختيار")}
        onChange={(event) => onChange?.(event.target.checked)}
        className="peer sr-only"
      />
      <span aria-hidden="true" className={`relative order-1 flex shrink-0 items-center justify-center border transition-colors peer-focus-visible:border-rust peer-focus-visible:ring-2 peer-focus-visible:ring-rust/30 ${type === "switch" ? "h-5 w-9 rounded-full" : `size-5 ${type === "radio" ? "rounded-full" : "rounded"}`} ${checked && !indeterminate ? "border-primary bg-primary" : type === "checkbox" && appearance === "default" ? "border-border-subtle bg-white shadow-[0_1px_2px_#061b160f]" : "border-border-strong bg-surface"} ${disabled ? "" : "group-hover:border-primary"}`}>
        {type === "checkbox" && checked && !indeterminate && <Check size={16} strokeWidth={2.5} className="text-surface" />}
        {type === "checkbox" && indeterminate && <Minus size={14} strokeWidth={2.5} className="text-primary" />}
        {type === "radio" && checked && <span className="absolute inset-[5px] rounded-full bg-surface" />}
        {type === "switch" && <span className={`absolute top-0.5 size-3.5 rounded-full ${checked ? "start-[18px] bg-surface" : "start-0.5 bg-border-strong"}`} />}
      </span>
      {label && <span className="order-2 min-w-0 wrap-anywhere">{label}</span>}
    </label>
  );
}
