import Button from "../../components/common/Button";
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
  const { filters, updateFilter, resetFilters, hasActiveFilters } =
    useDashboardFilters();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const { trainees, addTrainee } = useTrainees();

  const hasTrainees = trainees.length > 0;

  const {
    pageTrainees,
    totalItems,
    page,
    pageSize,
    setPage,
    sort,
    changeSort,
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

  const handleConfirmAddTrainee = (trainee: NewTrainee) => {
    addTrainee(trainee);

    resetFilters();
    setPage(1);
  };

  return (
    <div className="min-w-0 space-y-6">
      {/* Page Header */}
      <div
        className="flex min-h-19 flex-col gap-4
                   sm:flex-row sm:items-center
                   sm:justify-between"
      >
        <div className="space-y-1">
          <h1 className="text-[32px] font-bold leading-tight text-heading">
            لوحة التحكم
          </h1>

          <p className="text-sm font-semibold text-muted">{currentDate}</p>
        </div>

        <Button
          variant="Primary"
          type="button"
          onClick={handleAddTrainee}
          className="w-fit"
        >
          <Plus size={18} />
          إضافة متدرب
        </Button>
      </div>

      {/* Statistics */}
      <DashboardStats />
      {/* Filters and Table */}
      <div className="min-w-0 pt-2">
        {!hasTrainees ? (
          <TraineesEmptyState onAddTrainee={handleAddTrainee} />
        ) : (
          <div className="min-w-0 space-y-8">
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
              sort={sort}
              onSortChange={changeSort}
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
