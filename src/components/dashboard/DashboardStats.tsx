import StatsCard from "./StatsCard";
import { dashboardStats } from "../../constants/dashboard";

const DashboardStats = () => {
  return (
    <section
      aria-label="إحصائيات النادي"
      className="grid grid-cols-1 gap-4
                 sm:grid-cols-2
                 lg:grid-cols-3
                 xl:grid-cols-5 xl:gap-[18px]"
    >
      {dashboardStats.map((stat) => (
        <StatsCard key={stat.id} {...stat} />
      ))}
    </section>
  );
};

export default DashboardStats;
