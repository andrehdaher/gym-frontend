import Button from "../common/Button";
import { RotateCcw } from "lucide-react";

import Input from "../common/Input";

import {
  statusOptions,
  packageOptions,
} from "../../constants/filters";

import type {
  DashboardFiltersData,
  SubscriptionStatus,
  SubscriptionPackage,
} from "../../types/filters";

interface DashboardFiltersProps {
  filters: DashboardFiltersData;

  onFilterChange: <
    K extends keyof DashboardFiltersData
  >(
    key: K,
    value: DashboardFiltersData[K]
  ) => void;

  onReset: () => void;
  hasActiveFilters: boolean;
}

const DashboardFilters = ({
  filters,
  onFilterChange,
  onReset,
  hasActiveFilters,
}: DashboardFiltersProps) => {
  return (
    <section
      aria-label="البحث وتصفية المتدربين"
      className="space-y-3"
    >
      <div
        className="grid grid-cols-2 gap-3
                   lg:flex lg:items-center lg:gap-3.75"
      >
        {/* Search */}
        <Input kind="search" aria-label="البحث عن متدرب"
          value={filters.search}
          onChange={(value) =>
            onFilterChange("search", value)
          }
          placeholder="ابحث باسم المتدرب أو رقم الجوال"
          className="col-span-2 lg:min-w-0 lg:flex-1"
        />

        {/* Status Filter */}
        <Input kind="select"
          value={filters.status}
          options={statusOptions}
          onChange={(value) =>
            onFilterChange("status", value as SubscriptionStatus)
          }
          ariaLabel="حالة الاشتراك"
          className="w-full lg:w-59"
        />

        {/* Package Filter */}
        <Input kind="select"
          value={filters.package}
          options={packageOptions}
          onChange={(value) =>
            onFilterChange("package", value as SubscriptionPackage)
          }
          ariaLabel="نوع الباقة"
          className="w-full lg:w-59"
        />
      </div>

      {/* Reset Filters */}
      {hasActiveFilters && (
        <div className="flex justify-end">
          <Button variant="Tertiary" size="Small"
            type="button"
            onClick={onReset}
          >
            <RotateCcw size={14} />
            إعادة ضبط الفلاتر
          </Button>
        </div>
      )}
    </section>
  );
};

export default DashboardFilters;
