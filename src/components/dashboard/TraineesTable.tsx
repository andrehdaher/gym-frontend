import { useState } from "react";
import { Link } from "react-router";

import {
  Ellipsis,
  UsersRound,
  LoaderCircle,
  AlertCircle,
} from "lucide-react";

import SubscriptionStatus from "./SubscriptionStatus";
import Pagination from "../common/Pagination";

import {
  getInitials,
  formatExpiryDate,
  getPackageLabel,
} from "../../functions/trainees";

import type { Trainee } from "../../types/trainee";

interface TraineesTableProps {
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
  isLoading = false,
  error = null,
  onRetry,
}: TraineesTableProps) => {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const allSelected =
    trainees.length > 0 &&
    trainees.every((trainee) =>
      selectedIds.includes(trainee.id)
    );

  const toggleSelectAll = () => {
    if (allSelected) {
      setSelectedIds([]);
    } else {
      setSelectedIds(
        trainees.map((trainee) => trainee.id)
      );
    }
  };

  const toggleSelect = (id: string) => {
    setSelectedIds((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  return (
    <section
      aria-label="المتدربين و الاشتراكات"
      aria-busy={isLoading}
      className="min-w-0 overflow-hidden rounded-lg
                 border border-border bg-white"
    >
      {/* Table Header */}
      <div
        className="flex h-16 items-center justify-between
                   gap-3 border-b border-border px-6"
      >
        <h2 className="text-lg font-medium leading-7 text-heading">
          المتدربين و الاشتراكات
        </h2>

        <span className="text-xs leading-4 text-muted">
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
          <LoaderCircle
            size={30}
            className="animate-spin text-primary"
          />

          <p className="text-sm text-muted">
            جارٍ تحميل البيانات...
          </p>
        </div>

      /* Error State */
      ) : error ? (
        <div
          role="alert"
          className="flex min-h-64 flex-col
                     items-center justify-center gap-3 p-4"
        >
          <AlertCircle
            size={36}
            className="text-danger"
          />

          <h3 className="font-bold text-heading">
            حدث خطأ أثناء تحميل البيانات
          </h3>

          <p className="text-sm text-muted">
            {error}
          </p>

          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="rounded-md bg-primary
                         px-4 py-2 text-sm text-white"
            >
              إعادة المحاولة
            </button>
          )}
        </div>

      /* Empty State */
      ) : trainees.length === 0 ? (
        <div
          role="status"
          className="flex min-h-64 flex-col
                     items-center justify-center gap-3 p-4"
        >
          <UsersRound
            size={42}
            className="text-muted"
          />

          <h3 className="font-bold text-heading">
            لا توجد بيانات
          </h3>

          <p className="text-center text-sm text-muted">
            لا يوجد متدربون مطابقون لمعايير البحث
          </p>
        </div>
      ) : (
        <>
          {/* Table */}
          <div className="overflow-x-auto">
            <table
              className="w-full min-w-[1000px]
                         border-collapse text-right text-sm"
            >
              <thead
                className="h-16 border-b border-border
                           bg-surface-subtle text-xs text-muted"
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

                  <th
                    scope="col"
                    className="px-4 py-4 text-center font-medium"
                  >
                    الإجراءات
                  </th>
                </tr>
              </thead>

              <tbody className="text-sm">
                {trainees.map((trainee) => {
                  const isSelected =
                    selectedIds.includes(trainee.id);

                  return (
                    <tr
                      key={trainee.id}
                      className={`h-16 transition-colors ${
                        isSelected
                          ? "bg-orange-50"
                          : "hover:bg-gray-50"
                      }`}
                    >
                      {/* Checkbox */}
                      <td className="px-4 py-4">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() =>
                            toggleSelect(trainee.id)
                          }
                          aria-label={`تحديد ${trainee.name}`}
                          className="h-6 w-6 accent-primary"
                        />
                      </td>

                      {/* Trainee Name */}
                      <td className="px-4 py-4">
                        <div
                          className="flex items-center
                                     gap-3 whitespace-nowrap"
                        >
                          <div
                            className="flex h-8 w-8 shrink-0
                                       items-center justify-center
                                       rounded-full bg-primary
                                       text-sm text-white"
                          >
                            {getInitials(trainee.name)}
                          </div>

                          <Link to={`/trainees/${trainee.id}`} className="font-bold text-heading hover:text-primary">{trainee.name}</Link>
                        </div>
                      </td>

                      {/* Phone */}
                      <td className="whitespace-nowrap px-4 py-4">
                        <span dir="ltr">
                          {trainee.phone}
                        </span>
                      </td>

                      {/* Package */}
                      <td
                        className="whitespace-nowrap
                                   px-4 py-4 font-bold"
                      >
                        {getPackageLabel(trainee.package)}
                      </td>

                      {/* Expiry Date */}
                      <td
                        className="whitespace-nowrap
                                   px-4 py-4 font-bold"
                      >
                        {formatExpiryDate(trainee.expiryDate)}
                      </td>

                      {/* Status */}
                      <td className="px-4 py-4">
                        <SubscriptionStatus
                          status={trainee.status}
                        />
                      </td>

                      {/* Actions */}
                      <td className="px-4 py-4 text-center">
                        <Link to={`/trainees/${trainee.id}`} aria-label={`عرض ملف ${trainee.name}`} className="inline-flex rounded-md p-2 hover:text-primary"><Ellipsis size={20} /></Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Selected Items */}
          {selectedIds.length > 0 && (
            <div className="bg-orange-50 px-4 py-2">
              <p className="text-xs font-medium text-heading">
                تم تحديد {selectedIds.length} متدرب
              </p>
            </div>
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
