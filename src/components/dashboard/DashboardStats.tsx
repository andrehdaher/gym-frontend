import StatsCard from "./StatsCard";

import { dashboardStats } from "../../constants/dashboard";

import { formatLocalDate } from "../../functions/trainees";

import useTrainees from "../../hooks/useTrainees";

interface DashboardStatsProps {
  /** Previous monthly snapshots keyed by dashboardStats id, from the future API response. */
  previousValues?: Partial<
    Record<(typeof dashboardStats)[number]["id"], number | null>
  >;
}

const DashboardStats = ({ previousValues = {} }: DashboardStatsProps) => {
  const { trainees } = useTrainees();

  const currentMonth = formatLocalDate(new Date()).slice(0, 7);

  const values: Record<string, number> = {
    "total-trainees": trainees.length,

    "active-trainees": trainees.filter(
      (trainee) => trainee.status === "active" || trainee.status === "expiring",
    ).length,

    "expiring-subscriptions": trainees.filter(
      (trainee) => trainee.status === "expiring",
    ).length,

    "expired-subscriptions": trainees.filter(
      (trainee) => trainee.status === "expired",
    ).length,

    "new-trainees": trainees.filter((trainee) =>
      trainee.createdAt?.startsWith(currentMonth),
    ).length,
  };

  return (
    <section
      aria-label="إحصائيات النادي"
      className="grid grid-cols-1 items-center gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:min-h-46 xl:grid-cols-5"
    >
      {dashboardStats.map((stat) => (
        <StatsCard
          key={stat.id}
          {...stat}
          value={values[stat.id] ?? 0}
          previousValue={previousValues[stat.id]}
        />
      ))}
    </section>
  );
};

export default DashboardStats;
