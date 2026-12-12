import Button from "../common/Button";
import { useCallback, useId, useState } from "react";

import Alert from "../common/Alert";
import EmptyState from "../common/EmptyState";
import LoadingState from "../common/LoadingState";
import Table, { type TableColumn, type TableSort } from "../common/Table";

import TraineeActions, { TraineeActionsMenu } from "./TraineeActions";
import type { MenuPlacement, OpenTraineeMenu } from "./TraineeActions";

import SubscriptionStatus from "./SubscriptionStatus";
import Avatar from "../common/Avatar";

import {
  getInitials,
  formatExpiryDate,
  getPackageLabel,
} from "../../functions/trainees";

import type { Trainee } from "../../types/trainee";

interface TraineesTableProps {
  onViewAccount: (trainee: Trainee) => void;
  onRenewSubscription: (trainee: Trainee) => void;
  trainees: Trainee[];
  totalItems: number;
  page: number;
  pageSize: number;

  onPageChange: (page: number) => void;
  sort: TableSort;
  onSortChange: (sort: TableSort) => void;

  isLoading?: boolean;
  error?: string | null;
  onRetry?: () => void;
  onRowDoubleClick?: (trainee: Trainee) => void;
}

const TraineesTable = ({
  trainees,
  totalItems,
  page,
  pageSize,
  onPageChange,
  sort,
  onSortChange,
  onViewAccount,
  onRenewSubscription,
  isLoading = false,
  error = null,
  onRetry,
  onRowDoubleClick,
}: TraineesTableProps) => {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [openMenu, setOpenMenu] = useState<OpenTraineeMenu | null>(null);
  const menuId = useId();

  const closeMenu = useCallback(() => setOpenMenu(null), []);

  const toggleMenu = (
    trainee: Trainee,
    trigger: HTMLButtonElement,
    placement: MenuPlacement,
  ) => {
    setOpenMenu((current) =>
      current?.trainee.id === trainee.id && current.trigger === trigger
        ? null
        : { trainee, trigger, placement },
    );
  };

  const columns: TableColumn<Trainee>[] = [
    {
      key: "name",
      label: "المتدرب",
      width: "min-w-52",
      type: "avatar",
      sortable: true,
    },
    { key: "phone", label: "الرقم", width: "min-w-32", sortable: true },
    { key: "package", label: "الباقة", width: "min-w-28", sortable: true },
    { key: "expiry", label: "تاريخ الانتهاء", width: "min-w-36", sortable: true },
    {
      key: "status",
      label: "الحالة",
      width: "min-w-36",
      type: "status",
      sortable: true,
    },
    { key: "actions", label: "الإجراءات", width: "w-20", type: "action" },
  ];

  return (
    <section
      aria-label="المتدربون والاشتراكات"
      aria-busy={isLoading}
      className="min-w-0 overflow-hidden rounded-lg border border-border bg-white"
    >
      {/* Table Header */}
      <div className="flex h-16 items-center justify-between gap-3 border-b border-border px-6">
        <h2 className="text-lg font-medium text-heading">
          المتدربون والاشتراكات
        </h2>

        <span className="text-xs font-medium text-muted">
          {totalItems} متدرب
        </span>
      </div>

      {/* Loading State */}
      {isLoading ? (
        <LoadingState label="جارٍ تحميل البيانات..." />
      ) : /* Error State */
      error ? (
        <div className="flex min-h-64 items-center justify-center p-4"><Alert tone="error" title="حدث خطأ أثناء تحميل البيانات" description={error} action={onRetry && <Button variant="Primary" onClick={onRetry}>إعادة المحاولة</Button>} /></div>
      ) : /* Empty State */
      trainees.length === 0 ? (
        <EmptyState title="لا توجد بيانات" description="لا يوجد متدربون مطابقون لمعايير البحث" className="min-h-64 border-0" />
      ) : (
        <>
          <Table
            onRowDoubleClick={onRowDoubleClick}
            ariaLabel="المتدربون والاشتراكات"
            columns={columns}
            rows={trainees}
            getRowId={(trainee) => trainee.id}
            selectedIds={selectedIds}
            onSelectionChange={setSelectedIds}
            sort={sort}
            onSortChange={onSortChange}
            pagination={{
              page,
              pageSize,
              totalItems,
              onPageChange,
              itemLabel: "متدرب",
            }}
            renderCell={(trainee, key) => {
              const isSelected = selectedIds.includes(trainee.id);
              switch (key) {
                case "name":
                  return (
                    <div className="flex items-center gap-2 whitespace-nowrap">
                      <Avatar
                        initials={getInitials(trainee.name)}
                        inverse={isSelected}
                      />
                      <span className="font-bold">{trainee.name}</span>
                    </div>
                  );
                case "phone":
                  return <span dir="ltr">{trainee.phone}</span>;
                case "package":
                  return trainee.purchase?.packageName ?? getPackageLabel(trainee.package);
                case "expiry":
                  return formatExpiryDate(trainee.expiryDate);
                case "status":
                  return (
                    <SubscriptionStatus
                      status={trainee.status}
                      isSelected={isSelected}
                      traineeName={trainee.name}
                      isOpen={
                        openMenu?.trainee.id === trainee.id &&
                        openMenu.placement === "status"
                      }
                      menuId={menuId}
                      onClick={(event) =>
                        toggleMenu(trainee, event.currentTarget, "status")
                      }
                    />
                  );
                case "actions":
                  return (
                    <TraineeActions
                      trainee={trainee}
                      isSelected={isSelected}
                      isOpen={
                        openMenu?.trainee.id === trainee.id &&
                        openMenu.placement === "actions"
                      }
                      menuId={menuId}
                      onToggle={(trigger) =>
                        toggleMenu(trainee, trigger, "actions")
                      }
                    />
                  );
              }
            }}
          />
          {openMenu && (
            <TraineeActionsMenu
              openMenu={openMenu}
              menuId={menuId}
              onClose={closeMenu}
              onViewAccount={onViewAccount}
              onRenewSubscription={onRenewSubscription}
            />
          )}
        </>
      )}
    </section>
  );
};

export default TraineesTable;
