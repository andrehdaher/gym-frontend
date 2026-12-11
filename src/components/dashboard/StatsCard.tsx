import Card from "../common/Card";
import { formatMonthlyChange } from "../../functions/dashboard";
import type { StatsCardData } from "../../types/dashboard";

const metricTone = {
  dark: "neutral",
  success: "success",
  warning: "warning",
  danger: "error",
  info: "neutral",
} as const;

const StatsCard = ({
  title,
  value,
  description,
  previousValue,
  icon,
  color,
  dir,
}: StatsCardData) => (
  <Card
    variant="stat"
    tone={metricTone[color]}
    accent={color}
    title={title}
    value={value}
    description={
      previousValue == null
        ? description
        : formatMonthlyChange(value, previousValue)
    }
    icon={icon}
    dir={dir}
    fullWidth
  />
);

export default StatsCard;
