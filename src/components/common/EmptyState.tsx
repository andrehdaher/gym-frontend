import { UsersRound } from "lucide-react";
import type { ReactNode } from "react";

export interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: ReactNode;
  action?: ReactNode;
  className?: string;
}

/** Example: <EmptyState title="لا توجد نتائج" description="جرّب بحثًا آخر" /> */
export default function EmptyState({
  title,
  description,
  icon,
  action,
  className = "",
}: EmptyStateProps) {
  return (
    <div
      role="status"
      className={`flex min-h-60 w-full flex-col items-center justify-center rounded-lg border border-border bg-surface px-4 py-8 text-center ${className}`}
    >
      <div className="flex size-12 items-center justify-center rounded-lg bg-heading text-white">
        {icon ?? <UsersRound size={24} aria-hidden="true" />}
      </div>
      <h3 className="mt-5 text-lg font-bold text-heading">{title}</h3>
      {description && <p className="mt-3 text-sm text-muted">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
