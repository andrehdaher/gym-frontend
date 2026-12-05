import { Plus } from "lucide-react";

import DashboardStats from "../../components/dashboard/DashboardStats";
import DashboardFilters from "../../components/dashboard/DashboardFilters";
import TraineesTable from "../../components/dashboard/TraineesTable";
import type { Trainee } from "../../types/trainee";
import useDashboardFilters from "../../hooks/useDashboardFilters";
import useTraineesTable from "../../hooks/useTraineesTable";

import { mockTrainees } from "../../constants/trainees";

const Dashboard = () => {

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
  } = useTraineesTable(mockTrainees, filters);

  const currentDate = new Intl.DateTimeFormat("ar-SY", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date());

  const handleViewAccount = (trainee: Trainee) => {
  console.log("View account:", trainee);
};

const handleRenewSubscription = (trainee: Trainee) => {
  console.log("Renew subscription:", trainee);
};

  return (
    <div className="min-w-0 space-y-10">

      {/* Page Header */}
      <div
        className="flex flex-col gap-4
                   sm:flex-row sm:items-center
                   sm:justify-between"
      >
        <div className="space-y-3">
          <h1 className="text-[32px] font-bold leading-tight text-heading">
            لوحة التحكم
          </h1>

          <p className="text-lg font-semibold text-muted">
            {currentDate}
          </p>
        </div>

        <button
          type="button"
          disabled
          title="سيتم تفعيل الإضافة لاحقاً"
          className="flex h-12 w-fit items-center gap-2
                     rounded-md bg-primary px-5
                     text-base font-medium text-white
                     transition-colors hover:bg-primary-hover
                     disabled:opacity-100"
        >
          <Plus size={22} />
          إضافة متدرب
        </button>
      </div>

      {/* Statistics */}
      <DashboardStats />

      {/* Filters and Table */}
      <div className="min-w-0 space-y-9 pt-2">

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
  onViewAccount={handleViewAccount}
  onRenewSubscription={handleRenewSubscription}
/>

      </div>
    </div>
  );
};

export default Dashboard;
