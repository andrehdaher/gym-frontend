import Button from "../common/Button";
import {
  CircleCheck,
  CircleX,
  TriangleAlert,
} from "lucide-react";
import type { MouseEventHandler } from "react";

import type { Trainee } from "../../types/trainee";

interface SubscriptionStatusProps {
  status: Trainee["status"];
  isSelected?: boolean;
  traineeName: string;
  isOpen: boolean;
  menuId: string;
  onClick: MouseEventHandler<HTMLButtonElement>;
}

const statusConfig = {
  active: {
    label: "فعال",
    icon: CircleCheck,
    className: "text-success",
  },

  expiring: {
    label: "قريب الانتهاء",
    icon: TriangleAlert,
    className: "text-warning",
  },

  expired: {
    label: "منتهي",
    icon: CircleX,
    className: "text-danger",
  },
};

const badgeColors = {
  active: "border-emerald-200 bg-emerald-100 text-emerald-800",
  expired: "border-rust/20 bg-rust/10 text-rust",
  expiring: "border-amber-200 bg-amber-100 text-amber-900",
};

const SubscriptionStatus = (props: SubscriptionStatusProps | { status: Trainee["status"]; badge: true }) => {
  const { status } = props;
  const config = statusConfig[status];

  const Icon = config.icon;

  if ("badge" in props) {
    return <span className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-3 text-xs font-extrabold ${badgeColors[status]}`}>
      <Icon size={16} aria-hidden="true" />{config.label}
    </span>;
  }
  const { isSelected, traineeName, isOpen, menuId, onClick } = props;

  return (
    <Button variant="Tertiary" unstyled
      type="button"
      onClick={onClick}
      aria-label={`حالة ${traineeName}: ${config.label}، عرض الإجراءات`}
      aria-expanded={isOpen}
      aria-controls={isOpen ? menuId : undefined}
      className={`inline-flex items-center gap-1.5
                  whitespace-nowrap rounded-md
                  px-2 py-1 text-sm font-medium
                  transition-colors focus-visible:outline-2
                  focus-visible:outline-offset-2 focus-visible:outline-primary
                  ${
                    isSelected
                      ? "bg-transparent text-text-inverse hover:bg-rust"
                      : `bg-transparent hover:bg-surface-subtle ${config.className}`
                  }`}
    >
      <Icon size={16} aria-hidden="true" />

      {config.label}
    </Button>
  );
};

export default SubscriptionStatus;
