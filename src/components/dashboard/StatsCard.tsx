import type {
  StatsCardData,
  StatsCardColor,
} from "../../types/dashboard";

const colorStyles: Record<StatsCardColor, string> = {
  dark: "bg-heading",
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger",
  info: "bg-info",
};

const StatsCard = ({
  title,
  value,
  description,
  icon: Icon,
  color,
}: StatsCardData) => {
  return (
    <article
      className="flex min-h-[164px] flex-col items-start justify-between
                 gap-3 rounded-[var(--radius-card)] border border-border
                 bg-white p-6 text-right shadow-[0_4px_4px_rgba(21,21,26,0.12)]"
    >
      {/* Card Title */}
      <div className="flex items-center gap-2">
        <div
          className={`flex h-9 w-9 shrink-0 items-center
                      justify-center rounded-lg text-white
                      ${colorStyles[color]}`}
        >
          <Icon size={20} aria-hidden="true" />
        </div>

        <h3 className="text-base font-medium leading-5 text-heading">
          {title}
        </h3>
      </div>

      {/* Card Value */}
      <p className="text-[32px] font-medium leading-10 text-heading">
        {value}
      </p>

      {/* Card Description */}
      <p className="text-xs leading-4 text-muted">
        {description}
      </p>
    </article>
  );
};

export default StatsCard;
