import Button from "./Button";
export interface PaginationProps {
  page: number;
  pageSize: number;
  totalItems: number;
  onPageChange: (page: number) => void;
  itemLabel?: string;
  direction?: "rtl" | "ltr";
}

const Pagination = ({
  page,
  pageSize,
  totalItems,
  onPageChange,
  itemLabel = "عنصر",
  direction,
}: PaginationProps) => {
  const totalPages = Math.ceil(totalItems / pageSize);

  if (totalItems === 0) return null;

  const firstItem = (page - 1) * pageSize + 1;

  const lastItem = Math.min(page * pageSize, totalItems);

  const startPage = Math.max(1, Math.min(page - 1, totalPages - 2));

  const pages = Array.from(
    { length: Math.min(3, totalPages) },
    (_, index) => startPage + index,
  );

  return (
    <footer
      dir={direction}
      className="flex flex-col gap-4
                 px-6 py-4 sm:flex-row
                 sm:items-center sm:justify-between"
    >
      <p className="text-xs font-medium text-muted">
        عرض {firstItem} - {lastItem} من أصل {totalItems} {itemLabel}
      </p>

      <nav
        aria-label="صفحات الجدول"
        className="flex flex-wrap items-center gap-2"
      >
        <Button
          variant="Outline"
          size="Medium"
          type="button"
          disabled={page === 1}
          onClick={() => onPageChange(page - 1)}
        >
          السابق
        </Button>

        {pages.map((pageNumber) => (
          <Button
            variant={page === pageNumber ? "Primary" : "Tertiary"}
            size="Medium"
            type="button"
            key={pageNumber}
            onClick={() => onPageChange(pageNumber)}
            aria-current={page === pageNumber ? "page" : undefined}
            className="min-w-10"
          >
            {pageNumber}
          </Button>
        ))}

        <Button
          variant="Outline"
          size="Medium"
          type="button"
          disabled={page === totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          التالي
        </Button>
      </nav>
    </footer>
  );
};

export default Pagination;
