import Button from "../common/Button";
import { useCallback, useId, useState } from "react";

import { Check, UsersRound, LoaderCircle, AlertCircle } from "lucide-react";

import TraineeActions, { TraineeActionsMenu } from "./TraineeActions";
import type { MenuPlacement, OpenTraineeMenu } from "./TraineeActions";

import SubscriptionStatus from "./SubscriptionStatus";
import Pagination from "../common/Pagination";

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

  isLoading?: boolean;
  error?: string | null;
  onRetry?: () => void;
}

const TraineesTable = ({
  trainees,
  totalItems,
  page,
  pageSize,
  onPageChange,
  onViewAccount,
  onRenewSubscription,
  isLoading = false,
  error = null,
  onRetry,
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

  const allSelected =
    trainees.length > 0 &&
    trainees.every((trainee) => selectedIds.includes(trainee.id));

  const toggleSelectAll = () => {
    if (allSelected) {
      setSelectedIds([]);
    } else {
      setSelectedIds(trainees.map((trainee) => trainee.id));
    }
  };

  const toggleSelect = (id: string) => {
    setSelectedIds((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id],
    );
  };

  return (
    <section
      aria-label="المتدربون والاشتراكات"
      aria-busy={isLoading}
      className="min-w-0 overflow-hidden rounded-lg border border-border bg-white"
    >
      {/* Table Header */}
      <div
        className="flex h-19 items-center justify-betwe gap-3 border-b border-border px-7"
      >
        <h2 className="text-[22px] font-bold text-heading">
          المتدربون والاشتراكات
        </h2>

        <span className="text-sm font-semibold text-muted">
          {totalItems} متدرب
        </span>
      </div>

      {/* Loading State */}
      {isLoading ? (
        <div
          role="status"
          className="flex min-h-64 flex-col
                     items-center justify-center gap-3"
        >
          <LoaderCircle size={30} className="animate-spin text-primary" />

          <p className="text-sm text-muted">جارٍ تحميل البيانات...</p>
        </div>
      ) : /* Error State */
      error ? (
        <div
          role="alert"
          className="flex min-h-64 flex-col
                     items-center justify-center gap-3 p-4"
        >
          <AlertCircle size={36} className="text-danger" />

          <h3 className="font-bold text-heading">
            حدث خطأ أثناء تحميل البيانات
          </h3>

          <p className="text-sm text-muted">{error}</p>

          {onRetry && (
            <Button variant="Primary"
              type="button"
              onClick={onRetry}
            >
              إعادة المحاولة
            </Button>
          )}
        </div>
      ) : /* Empty State */
      trainees.length === 0 ? (
        <div
          role="status"
          className="flex min-h-64 flex-col
                     items-center justify-center gap-3 p-4"
        >
          <UsersRound size={42} className="text-muted" />

          <h3 className="font-bold text-heading">لا توجد بيانات</h3>

          <p className="text-center text-sm text-muted">
            لا يوجد متدربون مطابقون لمعايير البحث
          </p>
        </div>
      ) : (
        <>
          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-250 border-collapse text-right text-base">
              <thead
                className="h-19 border-b border-border
                           bg-[#F3F0EB] text-sm text-muted"
              >
                <tr>
                  <th scope="col" className="w-12 px-4 py-4">
                    <input
                      type="checkbox"
                      checked={allSelected}
                      onChange={toggleSelectAll}
                      aria-label="تحديد جميع متدربي الصفحة"
                      className="h-6 w-6 accent-primary"
                    />
                  </th>

                  <th scope="col" className="px-4 py-4 font-medium">
                    المتدرب
                  </th>

                  <th scope="col" className="px-4 py-4 font-medium">
                    الرقم
                  </th>

                  <th scope="col" className="px-4 py-4 font-medium">
                    الباقة
                  </th>

                  <th scope="col" className="px-4 py-4 font-medium">
                    تاريخ الانتهاء
                  </th>

                  <th scope="col" className="px-4 py-4 font-medium">
                    الحالة
                  </th>

                  <th scope="col" className="px-4 py-4 text-center font-medium">
                    الإجراءات
                  </th>
                </tr>
              </thead>
              <tbody>
                {trainees.map((trainee) => {
                  const isSelected = selectedIds.includes(trainee.id);

                  return (
                    <tr
                      key={trainee.id}
                      className={`transition-colors duration-150
                    ${
                      isSelected
                        ? "bg-primary text-white"
                        : "bg-white text-heading hover:bg-gray-50"
                    }`}
                    >
                      {/* Checkbox */}
                      <td className="px-4 py-4">
                        <div className="relative h-4 w-4">
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => toggleSelect(trainee.id)}
                            aria-label={`تحديد ${trainee.name}`}
                            className={`peer h-4 w-4 cursor-pointer
                          appearance-none rounded-sm
                          border transition-colors
                          focus-visible:outline-2
                          focus-visible:outline-offset-2
                          ${
                            isSelected
                              ? "border-white bg-transparent focus-visible:outline-white"
                              : "border-gray-400 bg-white focus-visible:outline-primary"
                          }`}
                          />

                          <Check
                            size={13}
                            aria-hidden="true"
                            className="pointer-events-none absolute
                         left-1/2 top-1/2
                         -translate-x-1/2
                         -translate-y-1/2
                         text-white opacity-0
                         peer-checked:opacity-100"
                          />
                        </div>
                      </td>

                      {/* Trainee Name */}
                      <td className="px-4 py-4">
                        <div
                          className="flex items-center gap-3
                       whitespace-nowrap"
                        >
                          <div
                            className={`flex h-9 w-9 shrink-0
                          items-center justify-center
                          rounded-full text-xs
                          font-bold transition-colors
                          ${
                            isSelected
                              ? "bg-white text-heading"
                              : "bg-primary text-white"
                          }`}
                          >
                            {getInitials(trainee.name)}
                          </div>

                          <span
                            className={`font-bold ${
                              isSelected ? "text-white" : "text-heading"
                            }`}
                          >
                            {trainee.name}
                          </span>
                        </div>
                      </td>

                      {/* Phone */}
                      <td className="whitespace-nowrap px-4 py-4">
                        <span dir="ltr">{trainee.phone}</span>
                      </td>

                      {/* Package */}
                      <td
                        className="whitespace-nowrap
                     px-4 py-4 font-medium"
                      >
                        {getPackageLabel(trainee.package)}
                      </td>

                      {/* Expiry Date */}
                      <td
                        className="whitespace-nowrap
                     px-4 py-4 font-medium"
                      >
                        {formatExpiryDate(trainee.expiryDate)}
                      </td>

                      {/* Status */}
                      <td className="px-4 py-4">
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
                      </td>

                      {/* Actions */}
                      <td className="px-4 py-4 text-center">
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
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {openMenu && (
            <TraineeActionsMenu
              openMenu={openMenu}
              menuId={menuId}
              onClose={closeMenu}
              onViewAccount={onViewAccount}
              onRenewSubscription={onRenewSubscription}
            />
          )}

          {/* Pagination */}
          <Pagination
            page={page}
            pageSize={pageSize}
            totalItems={totalItems}
            onPageChange={onPageChange}
          />
        </>
      )}
    </section>
  );
};

export default TraineesTable;
