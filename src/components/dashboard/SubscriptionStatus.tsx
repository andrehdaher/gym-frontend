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

const SubscriptionStatus = ({
  status,
  isSelected = false,
  traineeName,
  isOpen,
  menuId,
  onClick,
}: SubscriptionStatusProps) => {
  const config = statusConfig[status];

  const Icon = config.icon;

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
