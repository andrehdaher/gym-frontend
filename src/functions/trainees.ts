import type { Trainee } from "../types/trainee";
import type { DashboardFiltersData } from "../types/filters";

export const filterTrainees = (
  trainees: Trainee[],
  filters: DashboardFiltersData
): Trainee[] => {
  const search = filters.search.trim().toLowerCase();

  return trainees.filter((trainee) => {
    const matchesSearch =
      trainee.name.toLowerCase().includes(search) ||
      trainee.phone.includes(search);

    const matchesStatus =
      filters.status === "all" ||
      trainee.status === filters.status;

    const matchesPackage =
      filters.package === "all" ||
      trainee.package === filters.package;

    return (
      matchesSearch &&
      matchesStatus &&
      matchesPackage
    );
  });
};

export const getInitials = (name: string): string => {
  return name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join(" ");
};

export const formatExpiryDate = (date: string): string => {
  return new Intl.DateTimeFormat("ar-SY", {
    year: "numeric",
    month: "long",
    day: "numeric",
    calendar: "gregory",
  }).format(new Date(`${date}T00:00:00`));
};

export const getPackageLabel = (
  packageType: Trainee["package"]
): string => {
  const labels: Record<Trainee["package"], string> = {
    monthly: "شهري",
    semiAnnual: "نصف سنوي",
    annual: "سنوي",
  };

  return labels[packageType];
};

export const canRenewSubscription = (
  status: Trainee["status"]
): boolean => {
  return status === "expired" || status === "expiring";
};

const subscriptionMonths: Record<Trainee["package"], number> = {
  monthly: 1,
  semiAnnual: 6,
  annual: 12,
};

export const formatLocalDate = (date: Date): string => {
  const year = date.getFullYear();

  const month = String(
    date.getMonth() + 1
  ).padStart(2, "0");

  const day = String(
    date.getDate()
  ).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

export const getSubscriptionDates = (
  packageType: Trainee["package"],
  start = new Date()
) => {
  const months = subscriptionMonths[packageType];

  const year = start.getFullYear();
  const month = start.getMonth() + months;

  const lastDay = new Date(
    year,
    month + 1,
    0
  ).getDate();

  const end = new Date(
    year,
    month,
    Math.min(start.getDate(), lastDay)
  );

  return {
    startDate: formatLocalDate(start),
    expiryDate: formatLocalDate(end),
  };
};
