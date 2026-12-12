import type { ReactNode } from "react";
import { ArrowDown, ArrowUp } from "lucide-react";
import Pagination, { type PaginationProps } from "./Pagination";
import FormChoice from "./FormChoice";

export type TableCellType =
  | "text"
  | "header"
  | "checkbox"
  | "avatar"
  | "status"
  | "action";
export type TableRowState = "default" | "hover" | "selected" | "disabled";
export type TableSort = { key: string; direction: "asc" | "desc" } | null;

export interface TableColumn<T> {
  key: string;
  label: string;
  width?: string;
  type?: Exclude<TableCellType, "header" | "checkbox">;
  sortable?: boolean;
  sortValue?: (row: T) => string | number | null | undefined;
}

const cellBase =
  "box-border h-16 px-4 py-3 align-middle text-sm leading-5";
const stateColors: Record<TableRowState, string> = {
  default: "bg-white text-heading",
  hover: "bg-surface-subtle text-heading",
  selected: "bg-surface-selected text-text-inverse",
  disabled: "bg-white text-muted opacity-50",
};

export function TableCell({
  children,
  type = "text",
  state = "default",
  width,
  className = "",
  dir,
  sortDirection,
}: {
  children: ReactNode;
  type?: TableCellType;
  state?: TableRowState;
  width?: string;
  className?: string;
  dir?: "rtl" | "ltr";
  sortDirection?: "ascending" | "descending";
}) {
  const sizing =
    width ??
    (type === "checkbox" ? "w-12" : type === "action" ? "w-24" : "w-45");
  const alignment = type === "checkbox" ? "text-center" : "text-start";
  const classes = `${cellBase} ${sizing} ${alignment} ${type === "header" ? "bg-surface text-muted" : stateColors[state]} ${className}`;
  return type === "header" ? (
    <th scope="col" dir={dir} aria-sort={sortDirection} className={classes}>
      {children}
    </th>
  ) : (
    <td dir={dir} className={classes}>
      {children}
    </td>
  );
}

export function TableRow({
  children,
  state = "default",
  className = "",
  onDoubleClick,
}: {
  children: ReactNode;
  state?: TableRowState;
  className?: string;
  onDoubleClick?: () => void;
}) {
  return (
    <tr aria-selected={state === "selected"} className={className} onDoubleClick={(event) => {
      if (!(event.target as HTMLElement).closest("button, input, a, label")) onDoubleClick?.();
    }}>
      {children}
    </tr>
  );
}

export function TableHeader({ children }: { children: ReactNode }) {
  return (
    <thead className="bg-surface text-xs font-medium text-muted">
      <tr>{children}</tr>
    </thead>
  );
}

export interface TableProps<T> {
  ariaLabel: string;
  columns: TableColumn<T>[];
  rows: T[];
  getRowId: (row: T) => string;
  renderCell: (row: T, key: string) => ReactNode;
  selectedIds?: string[];
  onSelectionChange?: (ids: string[]) => void;
  isRowDisabled?: (row: T) => boolean;
  sort?: TableSort;
  onSortChange?: (sort: TableSort) => void;
  direction?: "rtl" | "ltr";
  pagination?: PaginationProps | false;
  className?: string;
  onRowDoubleClick?: (row: T) => void;
}

export default function Table<T>({
  ariaLabel,
  columns,
  rows,
  getRowId,
  renderCell,
  selectedIds = [],
  onSelectionChange,
  isRowDisabled,
  sort,
  onSortChange,
  direction = "rtl",
  pagination = false,
  className = "",
  onRowDoubleClick,
}: TableProps<T>) {
  const selectable = Boolean(onSelectionChange);
  const enabledIds = rows.filter((row) => !isRowDisabled?.(row)).map(getRowId);
  const allSelected =
    enabledIds.length > 0 && enabledIds.every((id) => selectedIds.includes(id));
  const someSelected =
    !allSelected && enabledIds.some((id) => selectedIds.includes(id));
  const toggleAll = () =>
    onSelectionChange?.(
      allSelected
        ? selectedIds.filter((id) => !enabledIds.includes(id))
        : [...new Set([...selectedIds, ...enabledIds])],
    );

  return (
    <div dir={direction} className={`min-w-0 ${className}`}>
      <div className="min-w-0 overflow-x-auto">
        <table
          aria-label={ariaLabel}
          className="w-full min-w-[850px] table-fixed border-collapse font-sans"
        >
          <TableHeader>
            {selectable && (
              <th scope="col" className="h-16 w-12 bg-surface px-3 text-center">
                <FormChoice
                  aria-label="تحديد كل الصفوف المعروضة"
                  checked={allSelected}
                  indeterminate={someSelected}
                  onChange={toggleAll}
                  disabled={enabledIds.length === 0}
                />
              </th>
            )}
            {columns.map((column) => {
              const active = sort?.key === column.key;
              const canSort = column.sortable && onSortChange;
              return (
                <TableCell
                  key={column.key}
                  type="header"
                  width={column.width}
                  sortDirection={
                    active
                      ? sort.direction === "asc"
                        ? "ascending"
                        : "descending"
                      : undefined
                  }
                  className="bg-surface text-xs font-medium text-muted"
                >
                  {canSort ? (
                    <button
                      type="button"
                      aria-label={`فرز حسب ${column.label}`}
                      onClick={() =>
                        onSortChange(
                          active && sort.direction === "asc"
                            ? { key: column.key, direction: "desc" }
                            : { key: column.key, direction: "asc" },
                        )
                      }
                      className="inline-flex items-center gap-1 text-start focus-visible:rounded focus-visible:outline-2 focus-visible:outline-rust"
                    >
                      {column.label}
                      {active ? (
                        sort.direction === "asc" ? (
                          <ArrowUp size={14} />
                        ) : (
                          <ArrowDown size={14} />
                        )
                      ) : null}
                    </button>
                  ) : (
                    column.label
                  )}
                </TableCell>
              );
            })}
          </TableHeader>
          <tbody>
            {rows.map((row) => {
              const id = getRowId(row);
              const disabled = Boolean(isRowDisabled?.(row));
              const selected = selectedIds.includes(id);
              const state: TableRowState = disabled
                ? "disabled"
                : selected
                  ? "selected"
                  : "default";
              return (
                <TableRow key={id} state={state} className="group" onDoubleClick={() => onRowDoubleClick?.(row)}>
                  {selectable && (
                    <TableCell
                      type="checkbox"
                      state={state}
                      className={
                        disabled || selected
                          ? ""
                          : "group-hover:bg-surface-subtle"
                      }
                    >
                      <FormChoice
                        aria-label={`تحديد الصف ${id}`}
                        checked={selected}
                        disabled={disabled}
                        onChange={() =>
                          onSelectionChange?.(
                            selected
                              ? selectedIds.filter((value) => value !== id)
                              : [...selectedIds, id],
                          )
                        }
                      />
                    </TableCell>
                  )}
                  {columns.map((column) => (
                    <TableCell
                      key={column.key}
                      type={column.type}
                      state={state}
                      width={column.width}
                      className={
                        disabled || selected
                          ? ""
                          : "group-hover:bg-surface-subtle"
                      }
                    >
                      {renderCell(row, column.key)}
                    </TableCell>
                  ))}
                </TableRow>
              );
            })}
          </tbody>
        </table>
      </div>
      {pagination && <Pagination {...pagination} />}
    </div>
  );
}
