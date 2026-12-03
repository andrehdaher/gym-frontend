import { useState } from "react";

import { filterTrainees } from "../functions/trainees";

import type { Trainee } from "../types/trainee";
import type { DashboardFiltersData } from "../types/filters";

const useTraineesTable = (
  trainees: Trainee[],
  filters: DashboardFiltersData
) => {
  const [currentPage, setPage] = useState(1);

  const pageSize = 6;

  const filteredTrainees = filterTrainees(
    trainees,
    filters
  );

  const totalItems = filteredTrainees.length;

  const totalPages = Math.max(
    1,
    Math.ceil(totalItems / pageSize)
  );

  const page = Math.min(currentPage, totalPages);

  const startIndex = (page - 1) * pageSize;

  const pageTrainees = filteredTrainees.slice(
    startIndex,
    startIndex + pageSize
  );

  return {
    pageTrainees,
    totalItems,
    totalPages,
    page,
    pageSize,
    setPage,
  };
};

export default useTraineesTable;