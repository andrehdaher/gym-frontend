import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { Ellipsis, LoaderCircle, Plus } from "lucide-react";

export type ButtonVariant = "Primary" | "Secondary" | "Tertiary" | "Outline" | "Destructive";
export type ButtonSize = "Small" | "Medium" | "Large";

interface BaseButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  leadingIcon?: boolean;
  trailingIcon?: boolean;
  showLabel?: boolean;
  unstyled?: boolean;
}

export type ButtonProps = BaseButtonProps & (
  | { iconOnly: true; icon?: ReactNode; children?: never; "aria-label": string }
  | { iconOnly?: false; icon?: never; children: ReactNode }
);

const baseClasses = "inline-flex max-w-full items-center justify-center gap-2 whitespace-nowrap rounded-md border font-sans text-sm font-medium leading-5 transition-colors duration-150 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-rust disabled:cursor-not-allowed disabled:bg-surface-subtle disabled:text-muted disabled:opacity-100";

const sizeClasses: Record<ButtonSize, string> = {
  Small: "min-h-8 px-[11px]",
  Medium: "min-h-10 px-[15px]",
  Large: "min-h-12 px-[19px]",
};

const variantClasses: Record<ButtonVariant, string> = {
  Primary: "border-transparent bg-primary text-text-inverse hover:not-disabled:bg-primary-hover active:not-disabled:bg-secondary",
  Secondary: "border-transparent bg-bone text-secondary hover:not-disabled:bg-surface-subtle active:not-disabled:bg-surface-subtle",
  Tertiary: "border-transparent text-secondary hover:not-disabled:bg-surface-subtle active:not-disabled:bg-surface-subtle",
  Outline: "border-border-strong text-secondary hover:not-disabled:bg-surface-subtle active:not-disabled:bg-surface-subtle disabled:border-border-strong",
  Destructive: "border-transparent bg-rust text-text-inverse hover:not-disabled:bg-secondary active:not-disabled:bg-secondary",
};

const iconClasses = "inline-flex size-9 shrink-0 items-center justify-center rounded-md bg-transparent p-2 transition-colors duration-150 hover:not-disabled:bg-rust hover:not-disabled:text-text-inverse active:not-disabled:bg-secondary active:not-disabled:text-text-inverse focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-0 focus-visible:outline-rust disabled:cursor-not-allowed disabled:bg-transparent disabled:text-text-disabled disabled:opacity-100";

const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = "Primary",
    size = "Medium",
    loading = false,
    leadingIcon = false,
    trailingIcon = false,
    showLabel = true,
    unstyled = false,
    iconOnly = false,
    icon,
    disabled,
    className = "",
    children,
    type = "button",
    ...props
  },
  ref,
) {
  return (
    <button
      {...props}
      ref={ref}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={
        unstyled
          ? className
          : `${iconOnly ? iconClasses : `${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]}`} ${className}`.trim()
      }
    >
      {iconOnly ? (
        loading ? (
          <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />
        ) : (
          <span className="flex size-5 shrink-0 items-center justify-center [&_svg]:size-5" aria-hidden="true">
            {icon ?? <Ellipsis />}
          </span>
        )
      ) : (
        <>
          {loading && <LoaderCircle className="size-5 shrink-0 animate-spin" aria-hidden="true" />}
          {!loading && trailingIcon && <Plus className="size-5 shrink-0" aria-hidden="true" />}
          {showLabel && <span className="contents">{children}</span>}
          {!loading && leadingIcon && <Plus className="size-5 shrink-0" aria-hidden="true" />}
        </>
      )}
    </button>
  );
});

export default Button;
