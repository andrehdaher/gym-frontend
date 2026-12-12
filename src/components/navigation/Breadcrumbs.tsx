import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router";

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  direction?: "rtl" | "ltr";
  className?: string;
}

export default function Breadcrumbs({ items, direction, className = "" }: BreadcrumbsProps) {
  if (!items.length) return null;
  return (
    <nav aria-label="مسار الصفحة" dir={direction} className={className}>
      <ol className="flex flex-wrap items-center gap-2 text-xs leading-5">
        {items.map((item, index) => {
          const isCurrent = index === items.length - 1;

          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-2">
              {index > 0 && (
                <>
                  <ChevronLeft size={16} aria-hidden="true" className="hidden text-muted rtl:block" />
                  <ChevronRight size={16} aria-hidden="true" className="hidden text-muted ltr:block" />
                </>
              )}
              {isCurrent || !item.to ? (
                <span aria-current={isCurrent ? "page" : undefined} className={isCurrent ? "text-heading" : "text-muted"}>
                  {item.label}
                </span>
              ) : (
                <Link to={item.to} className="text-muted hover:text-heading focus-visible:outline-2 focus-visible:outline-rust">
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
