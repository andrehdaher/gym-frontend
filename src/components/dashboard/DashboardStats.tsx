import StatsCard from "./StatsCard";
import { dashboardStats } from "../../constants/dashboard";
import { useGymStore, getStatus } from "../../store/GymStore";

const DashboardStats = () => {
  const { trainees } = useGymStore();
  const counts = { active: 0, expiring: 0, expired: 0 };
  trainees.forEach((trainee) => { counts[getStatus(trainee.expiryDate)] += 1; });
  const month = new Date().toISOString().slice(0, 7);
  const newCount = trainees.filter((trainee) => trainee.startDate?.startsWith(month)).length;
  const values = [trainees.length, counts.active, counts.expiring, counts.expired, newCount];
  return (
    <section
      aria-label="إحصائيات النادي"
      className="grid grid-cols-1 gap-4 py-[10px]
                 sm:grid-cols-2
                 lg:grid-cols-3
                 xl:grid-cols-5 xl:gap-4"
    >
      {dashboardStats.map((stat, index) => (
        <StatsCard key={stat.id} {...stat} value={values[index]} />
      ))}
    </section>
  );
};

export default DashboardStats;
