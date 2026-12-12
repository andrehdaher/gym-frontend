import type { HTMLAttributes, ReactNode } from "react";
import { CircleX, TriangleAlert, type LucideIcon } from "lucide-react";
import Button from "./Button";

type Shared = Omit<HTMLAttributes<HTMLElement>, "title"> & {
  title: string;
  description: ReactNode;
  dir?: "rtl" | "ltr";
  /** Allow a card to fill its grid cell instead of using Figma's reference width. */
  fullWidth?: boolean;
};

type StatCardProps = Shared & {
  variant: "stat";
  tone: "neutral" | "success" | "warning" | "error";
  value: number | string;
  icon?: LucideIcon;
  /** Optional dashboard accent when a metric needs its own icon color. */
  accent?: "dark" | "success" | "warning" | "danger" | "info";
  actionLabel?: never;
  onAction?: never;
  badgeLabel?: never;
  children?: never;
};

type TextCardProps = Shared & {
  variant: "basic" | "content";
  children?: ReactNode;
  tone?: never;
  value?: never;
  icon?: never;
  accent?: never;
  actionLabel?: never;
  onAction?: never;
  badgeLabel?: never;
};

type InformationCardProps = Shared & {
  variant: "information";
  badgeLabel?: string;
  badge?: ReactNode;
  badgeIcon?: LucideIcon;
  tone?: never;
  value?: never;
  icon?: never;
  accent?: never;
  actionLabel?: never;
  onAction?: never;
  children?: never;
};

type ActionCardProps = Shared & {
  variant: "action";
  actionLabel: string;
  onAction: () => void;
  tone?: never;
  value?: never;
  icon?: never;
  accent?: never;
  badgeLabel?: never;
  children?: never;
};

export type CardProps =
  | StatCardProps
  | TextCardProps
  | InformationCardProps
  | ActionCardProps;

const toneAccent = {
  neutral: "bg-muted text-text-inverse",
  success: "bg-surface-subtle text-primary",
  warning: "bg-rust text-text-inverse",
  error: "bg-secondary text-text-inverse",
} as const;

const metricAccent = {
  dark: "bg-secondary text-text-inverse",
  success: "bg-success text-text-inverse",
  warning: "bg-primary text-text-inverse",
  danger: "bg-rust text-text-inverse",
  info: "bg-info text-text-inverse",
} as const;

/** Figma Card/Basic, Content, Information, Action and Stat. */
const Card = (props: CardProps) => {
  const {
    variant,
    title,
    description,
    className = "",
    dir,
    fullWidth = false,
    ...rest
  } = props;
  const widthClass = fullWidth
    ? "w-full"
    : variant === "stat"
      ? "w-full max-w-[252px]"
      : "w-full max-w-[360px]";
  const heightClass =
    variant === "action"
      ? "min-h-[170px]"
      : variant === "information"
        ? "min-h-[126px]"
        : "min-h-[120px]";
  const common = {
    dir,
    className: `min-w-0 rounded-lg border border-border p-6 text-start ${widthClass} ${variant === "stat" ? "flex min-h-[164px] flex-col items-start justify-between gap-2 bg-white shadow-[0_4px_4px_#15151a1f]" : `flex flex-col gap-4 bg-surface ${heightClass}`} ${className}`,
  };

  if (variant === "stat") {
    const { icon, tone, accent, value, ...htmlProps } = rest as Omit<
      StatCardProps,
      keyof Shared | "variant"
    >;
    const Icon = icon ?? (tone === "warning" ? TriangleAlert : CircleX);
    return (
      <article {...htmlProps} {...common}>
        <div className="flex max-w-full min-w-0 items-center gap-2">
          <span
            className={`flex size-9 shrink-0 items-center justify-center rounded-lg ${accent ? metricAccent[accent] : toneAccent[tone]}`}
          >
            <Icon size={20} strokeWidth={2} aria-hidden="true" />
          </span>
          <h3 className="min-w-0 whitespace-nowrap text-[15px] font-medium leading-5 text-heading">
            {title}
          </h3>
        </div>
        <p className="text-[32px] font-medium leading-10 text-heading">
          <bdi dir="ltr">
            {typeof value === "number"
              ? new Intl.NumberFormat("en-US").format(value)
              : value}
          </bdi>
        </p>
        <p className="max-w-full text-xs leading-4 text-muted">{description}</p>
      </article>
    );
  }

  if (variant === "information") {
    const {
      badgeLabel,
      badge,
      badgeIcon: BadgeIcon = TriangleAlert,
      ...htmlProps
    } = rest as Omit<InformationCardProps, keyof Shared | "variant">;
    return (
      <article {...htmlProps} {...common}>
        <div className="flex w-full min-w-0 flex-wrap items-center justify-between gap-3">
          <h3 className="text-lg font-medium leading-7 text-heading">
            {title}
          </h3>
          {badge ?? <span className="inline-flex shrink-0 items-center rounded-[30px] border-[1.856px] border-[#a7f3d0] bg-[#d1fae5] p-2 text-xs text-primary">
            <span className="inline-flex items-center gap-2 px-2 py-0.75">
              <BadgeIcon size={16} aria-hidden="true" />
              {badgeLabel}
            </span>
          </span>}
        </div>
        <p className="text-sm leading-5 text-muted">{description}</p>
      </article>
    );
  }

  if (variant === "action") {
    const { actionLabel, onAction, ...htmlProps } = rest as Omit<
      ActionCardProps,
      keyof Shared | "variant"
    >;
    return (
      <article {...htmlProps} {...common}>
        <h3 className="w-full text-lg font-medium leading-7 text-heading">
          {title}
        </h3>
        <p className="w-full text-sm leading-5 text-muted">{description}</p>
        <Button
          variant="Outline"
          onClick={onAction}
          className="self-start border-border-strong!"
        >
          {actionLabel}
        </Button>
      </article>
    );
  }

  const { children, ...htmlProps } = rest as Omit<
    HTMLAttributes<HTMLElement>,
    "title"
  >;
  return (
    <article {...htmlProps} {...common}>
      <h3 className="w-full text-lg font-medium leading-7 text-heading">
        {title}
      </h3>
      <p className="w-full text-sm leading-5 text-muted">{description}</p>
      {children}
    </article>
  );
};

export default Card;
