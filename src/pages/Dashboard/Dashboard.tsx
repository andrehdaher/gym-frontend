import { Plus } from "lucide-react";

import DashboardStats from "../../components/dashboard/DashboardStats";
import DashboardFilters from "../../components/dashboard/DashboardFilters";
import TraineesTable from "../../components/dashboard/TraineesTable";
import type { Trainee } from "../../types/trainee";
import useDashboardFilters from "../../hooks/useDashboardFilters";
import useTraineesTable from "../../hooks/useTraineesTable";
import TraineesEmptyState from "../../components/dashboard/TraineesEmptyState";
import { useState } from "react";

import AddTraineeModal from "../../components/trainees/AddTraineeModal";

import useTrainees from "../../hooks/useTrainees";

import type { NewTrainee } from "../../types/trainee";


const Dashboard = () => {

  const {
    filters,
    updateFilter,
    resetFilters,
    hasActiveFilters,
  } = useDashboardFilters();
  const [isAddModalOpen, setIsAddModalOpen] =
  useState(false);

const { trainees, addTrainee } = useTrainees();

const hasTrainees = trainees.length > 0;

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

  const handleViewAccount = (trainee: Trainee) => {
  console.log("View account:", trainee);
};

const handleRenewSubscription = (trainee: Trainee) => {
  console.log("Renew subscription:", trainee);
};


const handleAddTrainee = () => {
  setIsAddModalOpen(true);
};

const handleCloseAddModal = () => {
  setIsAddModalOpen(false);
};

const handleConfirmAddTrainee = (
  trainee: NewTrainee
) => {
  addTrainee(trainee);

  resetFilters();
  setPage(1);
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
  onClick={handleAddTrainee}
  className="flex w-fit items-center gap-2
             rounded-md bg-primary
             px-4 py-2.5 text-sm font-medium
             text-white transition-colors
             hover:bg-primary-hover"
>
  <Plus size={18} />

  إضافة متدرب
</button>
      </div>

      {/* Statistics */}
<DashboardStats />
      {/* Filters and Table */}
      <div className="min-w-0 space-y-9 pt-2">
{!hasTrainees ? (
  <TraineesEmptyState
    onAddTrainee={handleAddTrainee}
  />
) : (
  <div className="min-w-0 space-y-4">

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
)}
      </div>
      <AddTraineeModal
  isOpen={isAddModalOpen}
  onClose={handleCloseAddModal}
  onAdd={handleConfirmAddTrainee}
/>
    </div>
  );
  
};

export default Dashboard;
