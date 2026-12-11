type AvatarSize = "small" | "medium" | "large";

interface AvatarProps {
  initials: string;
  size?: AvatarSize;
  inverse?: boolean;
  className?: string;
}

const sizeClasses: Record<AvatarSize, string> = {
  small: "h-8 w-8 rounded-full",
  medium: "h-9 w-9 rounded-full",
  large: "h-12 w-12 rounded-2xl",
};

export default function Avatar({
  initials,
  size = "small",
  inverse = false,
  className = "",
}: AvatarProps) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center whitespace-nowrap
        text-xs leading-4 font-medium transition-colors ${sizeClasses[size]}
        ${inverse ? "bg-bone text-secondary" : "bg-primary text-text-inverse"}
        ${className}`}
    >
      <span dir="auto">{initials}</span>
    </span>
  );
}
