import Button from "./Button";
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
        <Button variant="Outline" size="Large"
          type="button"
          disabled={page === 1}
          onClick={() => onPageChange(page - 1)}
        >
          السابق
        </Button>

        {pages.map((pageNumber) => (
          <Button variant={page === pageNumber ? "Primary" : "Tertiary"} size="Large"
            type="button"
            key={pageNumber}
            onClick={() => onPageChange(pageNumber)}
            aria-current={
              page === pageNumber ? "page" : undefined
            }
            className="min-w-12"
          >
            {pageNumber}
          </Button>
        ))}

        <Button variant="Outline" size="Large"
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
