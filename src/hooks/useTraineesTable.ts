import { useState } from "react";

import { filterTrainees } from "../functions/trainees";

import type { Trainee } from "../types/trainee";
import type { DashboardFiltersData } from "../types/filters";
import type { TableSort } from "../components/common/Table";

const useTraineesTable = (
  trainees: Trainee[],
  filters: DashboardFiltersData,
) => {
  const [currentPage, setPage] = useState(1);
  const [sort, setSort] = useState<TableSort>(null);

  const pageSize = 6;

  const filteredTrainees = filterTrainees(trainees, filters);

  const sortedTrainees = sort
    ? [...filteredTrainees].sort((a, b) => {
        const values: Record<string, (trainee: Trainee) => string> = {
          name: (trainee) => trainee.name,
          phone: (trainee) => trainee.phone,
          package: (trainee) => trainee.package,
          expiry: (trainee) => trainee.expiryDate,
          status: (trainee) => trainee.status,
        };
        const getValue = values[sort.key];
        if (!getValue) return 0;
        const result = getValue(a).localeCompare(getValue(b), "ar", {
          numeric: true,
        });
        return sort.direction === "asc" ? result : -result;
      })
    : filteredTrainees;

  const changeSort = (nextSort: TableSort) => {
    setSort(nextSort);
    setPage(1);
  };

  const totalItems = sortedTrainees.length;

  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));

  const page = Math.min(currentPage, totalPages);

  const startIndex = (page - 1) * pageSize;

  const pageTrainees = sortedTrainees.slice(startIndex, startIndex + pageSize);

  return {
    pageTrainees,
    totalItems,
    totalPages,
    page,
    pageSize,
    setPage,
    sort,
    changeSort,
  };
};

export default useTraineesTable;
