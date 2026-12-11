import { LoaderCircle } from "lucide-react";

export interface LoadingStateProps {
  label?: string;
  className?: string;
}

/** Example: <LoadingState label="جارٍ تحميل المتدربين…" /> */
export default function LoadingState({
  label = "جارٍ التحميل…",
  className = "",
}: LoadingStateProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex min-h-64 items-center justify-center gap-2 text-sm text-muted ${className}`}
    >
      <LoaderCircle
        size={20}
        className="animate-spin text-primary motion-reduce:animate-none"
        aria-hidden="true"
      />
      <span>{label}</span>
    </div>
  );
}
