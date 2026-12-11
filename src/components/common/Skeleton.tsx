export interface SkeletonProps {
  variant?: "card" | "text" | "circle";
  className?: string;
}

/** Example: <Skeleton variant="card" /> */
export default function Skeleton({
  variant = "card",
  className = "",
}: SkeletonProps) {
  const pulse = "animate-pulse bg-surface-subtle motion-reduce:animate-none";
  if (variant === "text")
    return (
      <div
        aria-hidden="true"
        className={`${pulse} h-4 w-full rounded ${className}`}
      />
    );
  if (variant === "circle")
    return (
      <div
        aria-hidden="true"
        className={`${pulse} size-10 rounded-full ${className}`}
      />
    );
  return (
    <div
      aria-hidden="true"
      className={`w-full max-w-72.5 space-y-4 rounded-lg border border-border bg-surface p-5 ${className}`}
    >
      <div className={`${pulse} h-5 w-2/3 rounded`} />
      <div className={`${pulse} h-4 w-full rounded`} />
      <div className={`${pulse} h-4 w-4/5 rounded`} />
    </div>
  );
}
