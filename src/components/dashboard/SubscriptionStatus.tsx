import {
  CircleCheck,
  CircleX,
  TriangleAlert,
} from "lucide-react";

import type { Trainee } from "../../types/trainee";

interface SubscriptionStatusProps {
  status: Trainee["status"];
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
    className: "text-[#C24712]",
  },

  expired: {
    label: "منتهي",
    icon: CircleX,
    className: "text-danger",
  },
};

const SubscriptionStatus = ({
  status,
}: SubscriptionStatusProps) => {
  const config = statusConfig[status];

  const Icon = config.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5
                  whitespace-nowrap text-base font-semibold
                  ${config.className}`}
    >
      <Icon size={22} aria-hidden="true" />
      {config.label}
    </span>
  );
};

export default SubscriptionStatus;
