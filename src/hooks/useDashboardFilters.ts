import { useState } from "react";

import { defaultDashboardFilters } from "../constants/filters";

import type {
  DashboardFiltersData,
} from "../types/filters";

const useDashboardFilters = () => {
  const [filters, setFilters] =
    useState<DashboardFiltersData>(
      defaultDashboardFilters
    );

  const updateFilter = <
    K extends keyof DashboardFiltersData
  >(
    key: K,
    value: DashboardFiltersData[K]
  ) => {
    setFilters((previousFilters) => ({
      ...previousFilters,
      [key]: value,
    }));
  };

  const resetFilters = () => {
    setFilters({ ...defaultDashboardFilters });
  };

  const hasActiveFilters =
    filters.search !== "" ||
    filters.status !== "all" ||
    filters.package !== "all";

  return {
    filters,
    updateFilter,
    resetFilters,
    hasActiveFilters,
  };
};

export default useDashboardFilters;