import { Plus } from "lucide-react";

import DashboardStats from "../../components/dashboard/DashboardStats";
import DashboardFilters from "../../components/dashboard/DashboardFilters";
import TraineesTable from "../../components/dashboard/TraineesTable";

import useDashboardFilters from "../../hooks/useDashboardFilters";
import useTraineesTable from "../../hooks/useTraineesTable";

import { useGymStore } from "../../store/GymStore";
import { useNavigate } from "react-router";

const Dashboard = () => {
  const { trainees } = useGymStore();
  const navigate = useNavigate();

  const {
    filters,
    updateFilter,
    resetFilters,
    hasActiveFilters,
  } = useDashboardFilters();

  const {
    pageTrainees,
    totalItems,
    page,
    pageSize,
    setPage,
  } = useTraineesTable(trainees, filters);

  const currentDate = new Intl.DateTimeFormat("ar-SY", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date());

  return (
    <div className="min-w-0">

      {/* Page Header */}
      <div
        className="flex flex-col gap-4
                   sm:flex-row sm:items-center
                   sm:justify-between"
      >
        <div className="space-y-2">
          <h1 className="text-[28px] font-medium leading-[44px] text-heading">
            لوحة التحكم
          </h1>

          <p className="text-sm leading-6 text-muted">
            {currentDate}
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate("/trainees")}
          className="flex h-10 w-fit items-center gap-2
                     rounded-md bg-primary px-4
                     text-sm font-medium text-white
                     transition-colors hover:bg-primary-hover
                     disabled:opacity-100"
        >
          <Plus size={16} />
          إضافة متدرب
        </button>
      </div>

      {/* Statistics */}
      <div className="mt-6"><DashboardStats /></div>

      {/* Filters and Table */}
      <div className="mt-8 min-w-0 space-y-8">

        <DashboardFilters
          filters={filters}
          hasActiveFilters={hasActiveFilters}
          onFilterChange={(key, value) => {
            updateFilter(key, value);
            setPage(1);
          }}
          onReset={() => {
            resetFilters();
            setPage(1);
          }}
        />

        <TraineesTable
          key={JSON.stringify([filters, page])}
          trainees={pageTrainees}
          totalItems={totalItems}
          page={page}
          pageSize={pageSize}
          onPageChange={setPage}
        />

      </div>
    </div>
  );
};

export default Dashboard;
