import RenewSubscriptionModal from "../../components/trainees/RenewSubscriptionModal";
import { useToast } from "../../components/common/Toast";
import Button from "../../components/common/Button";
import { Plus } from "lucide-react";
import { useNavigate } from "react-router";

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
  const navigate = useNavigate();
  const { filters, updateFilter, resetFilters, hasActiveFilters } =
    useDashboardFilters();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const { trainees, addTrainee, renewTrainee } = useTrainees();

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
    navigate(`/trainees/${trainee.id}`);
  };

  const [renewTarget, setRenewTarget] = useState<Trainee | null>(null);
  const { showToast } = useToast();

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
          <h1 className="text-[28px] font-medium leading-11 text-heading">
            لوحة التحكم
          </h1>

          <p className="text-sm leading-6 text-muted">{currentDate}</p>
        </div>

        <Button
          variant="Primary"
          type="button"
          onClick={handleAddTrainee}
          className="w-fit"
        >
          <Plus size={20} />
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
              onRowDoubleClick={handleViewAccount}
              onRenewSubscription={setRenewTarget}
            />
          </div>
        )}
      </div>
      <RenewSubscriptionModal
        trainee={renewTarget}
        onClose={() => setRenewTarget(null)}
        onConfirm={(plan, start, end) => {
          if (!renewTarget) return;
          renewTrainee(renewTarget.id, plan, start, end);
          setRenewTarget(null);
          showToast({ tone: "success", title: "تم تجديد الاشتراك بنجاح" });
        }}
      />
      <AddTraineeModal
        isOpen={isAddModalOpen}
        onClose={handleCloseAddModal}
        onAdd={handleConfirmAddTrainee}
      />
    </div>
  );
};

export default Dashboard;
