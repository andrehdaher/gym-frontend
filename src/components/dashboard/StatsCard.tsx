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
      className="flex min-h-[194px] flex-col justify-between
                 gap-3 rounded-lg border border-border
                 bg-white p-6 shadow-md
                 transition-shadow hover:shadow-md"
    >
      {/* Card Title */}
      <div className="flex items-center gap-2">
        <div
          className={`flex h-[42px] w-[42px] shrink-0 items-center
                      justify-center rounded-lg text-white
                      ${colorStyles[color]}`}
        >
          <Icon size={23} aria-hidden="true" />
        </div>

        <h3 className="text-lg font-medium text-heading">
          {title}
        </h3>
      </div>

      {/* Card Value */}
      <p className="text-[38px] font-bold leading-none text-heading">
        {value}
      </p>

      {/* Card Description */}
      <p className="text-base font-semibold text-muted">
        {description}
      </p>
    </article>
  );
};

export default StatsCard;
