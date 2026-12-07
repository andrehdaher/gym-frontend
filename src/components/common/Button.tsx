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

const baseClasses = "inline-flex max-w-full items-center justify-center gap-2 whitespace-nowrap rounded-md border border-transparent font-sans text-sm font-medium leading-5 transition-colors duration-150 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[#a53712] disabled:cursor-not-allowed disabled:bg-[rgba(140,152,168,0.12)] disabled:text-[rgba(21,21,26,0.72)] disabled:opacity-100";

const sizeClasses: Record<ButtonSize, string> = {
  Small: "min-h-8 px-[11px]",
  Medium: "min-h-10 px-[15px]",
  Large: "min-h-12 px-[19px]",
};

const variantClasses: Record<ButtonVariant, string> = {
  Primary: "bg-[#ff621f] text-[#f4f1ec] hover:not-disabled:bg-[#a53712] active:not-disabled:bg-[#15151a]",
  Secondary: "bg-[#f4f1ec] text-[#15151a] hover:not-disabled:bg-[rgba(140,152,168,0.12)] active:not-disabled:bg-[rgba(140,152,168,0.12)]",
  Tertiary: "text-[#15151a] hover:not-disabled:bg-[rgba(140,152,168,0.12)] active:not-disabled:bg-[rgba(140,152,168,0.12)]",
  Outline: "border-[#8c98a8] text-[#15151a] hover:not-disabled:bg-[rgba(140,152,168,0.12)] active:not-disabled:bg-[rgba(140,152,168,0.12)] disabled:border-[#8c98a8]",
  Destructive: "bg-[#a53712] text-[#f4f1ec] hover:not-disabled:bg-[#15151a] active:not-disabled:bg-[#15151a]",
};

const iconClasses = "inline-flex size-9 shrink-0 items-center justify-center rounded-md bg-transparent p-2 transition-colors duration-150 hover:not-disabled:bg-[#a53712] hover:not-disabled:text-[#f4f1ec] active:not-disabled:bg-[#15151a] active:not-disabled:text-[#f4f1ec] focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-0 focus-visible:outline-[#a53712] disabled:cursor-not-allowed disabled:bg-transparent disabled:text-[#8c98a8] disabled:opacity-100";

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
