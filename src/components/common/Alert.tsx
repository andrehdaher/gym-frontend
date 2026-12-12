import { CircleCheck, CircleX, Info, TriangleAlert, X } from "lucide-react";
import type { ReactNode } from "react";

export type FeedbackTone = "success" | "error" | "warning" | "info";

const icons = {
  success: CircleCheck,
  error: CircleX,
  warning: TriangleAlert,
  info: Info,
};
const colors = {
  success: "text-success",
  error: "text-danger",
  warning: "text-warning",
  info: "text-info",
};

export interface AlertProps {
  tone?: FeedbackTone;
  title: string;
  description?: ReactNode;
  action?: ReactNode;
  onClose?: () => void;
  className?: string;
  role?: "alert" | "status";
  surface?: "default" | "muted";
}

/** Inline feedback. Example: <Alert tone="error" title="تعذر الحفظ" description={error} /> */
export default function Alert({
  tone = "info",
  title,
  description,
  action,
  onClose,
  className = "",
  role,
  surface,
}: AlertProps) {
  const Icon = icons[tone];
  return (
    <div
      role={role ?? (tone === "error" ? "alert" : "status")}
      className={`flex w-full max-w-120 items-start gap-3 rounded-lg border border-border p-4 text-start shadow-sm ${surface === "muted" || (surface !== "default" && tone !== "success") ? "bg-surface" : "bg-white"} ${className}`}
    >
      <Icon
        size={18}
        className={`mt-0.5 shrink-0 ${colors[tone]}`}
        aria-hidden="true"
      />
      <div className="min-w-0 flex-1">
        <p
          className={`text-sm text-heading ${tone === "success" ? "font-medium" : "font-bold"}`}
        >
          {title}
        </p>
        {description && (
          <div className="mt-1 text-xs leading-5 text-muted">{description}</div>
        )}
        {action && <div className="mt-3">{action}</div>}
      </div>
      {onClose && (
        <button
          type="button"
          aria-label="إغلاق التنبيه"
          onClick={onClose}
          className="shrink-0 rounded p-1 text-muted hover:bg-surface-subtle focus-visible:outline-2 focus-visible:outline-primary"
        >
          <X size={16} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
