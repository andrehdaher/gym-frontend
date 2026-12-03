interface PaginationProps {
  page: number;
  pageSize: number;
  totalItems: number;
  onPageChange: (page: number) => void;
}

const Pagination = ({
  page,
  pageSize,
  totalItems,
  onPageChange,
}: PaginationProps) => {
  const totalPages = Math.ceil(totalItems / pageSize);

  if (totalItems === 0) return null;

  const firstItem = (page - 1) * pageSize + 1;

  const lastItem = Math.min(
    page * pageSize,
    totalItems
  );

  const startPage = Math.max(
    1,
    Math.min(page - 1, totalPages - 2)
  );

  const pages = Array.from(
    { length: Math.min(3, totalPages) },
    (_, index) => startPage + index
  );

  const buttonClass =
    "h-12 rounded-md border border-border px-4 " +
    "text-base transition-colors hover:bg-gray-100 " +
    "disabled:opacity-40 disabled:cursor-not-allowed";

  return (
    <footer
      className="flex flex-col gap-4
                 px-7 py-4 sm:flex-row
                 sm:items-center sm:justify-between"
    >
      <p className="text-base font-semibold text-muted">
        عرض {firstItem} - {lastItem} من أصل{" "}
        {totalItems} متدرب
      </p>

      <nav
        aria-label="صفحات الجدول"
        className="flex flex-wrap items-center gap-2"
      >
        <button
          type="button"
          disabled={page === 1}
          onClick={() => onPageChange(page - 1)}
          className={buttonClass}
        >
          السابق
        </button>

        {pages.map((pageNumber) => (
          <button
            type="button"
            key={pageNumber}
            onClick={() => onPageChange(pageNumber)}
            aria-current={
              page === pageNumber ? "page" : undefined
            }
            className={`h-12 min-w-12 rounded-md px-2
                        text-base font-medium transition-colors
                        ${
                          page === pageNumber
                            ? "bg-primary text-white"
                            : "text-heading hover:bg-gray-100"
                        }`}
          >
            {pageNumber}
          </button>
        ))}

        <button
          type="button"
          disabled={page === totalPages}
          onClick={() => onPageChange(page + 1)}
          className={buttonClass}
        >
          التالي
        </button>
      </nav>
    </footer>
  );
};

export default Pagination;
