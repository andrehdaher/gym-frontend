import { useState } from "react";
import { money } from "../../../functions/currency";
import { formatPackageDate } from "../../../functions/trainees";
import type { SubscriptionHistoryEntry } from "../../../types/trainee";
import Button from "../../common/Button";
import EmptyState from "../../common/EmptyState";

export default function SubscriptionHistory({ entries }: { entries: SubscriptionHistoryEntry[] }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <section className="overflow-hidden rounded-lg border border-border">
      <h2 className="flex h-12 items-center border-b border-border bg-bone px-4 text-sm font-medium">سجل الاشتراكات</h2>
      {!entries.length && <EmptyState title="لا توجد اشتراكات سابقة" />}
      <ul className="divide-y divide-border text-xs font-medium">
        {(expanded ? entries : entries.slice(0, 5)).map((entry) => (
          <li key={entry.id} className="flex min-h-[59px] items-center justify-between gap-3 px-4 py-2.5">
            <div className="space-y-1">
              <p>{entry.packageName}</p>
              <time className="block text-muted" dateTime={entry.startDate}>{formatPackageDate(entry.startDate, true)}</time>
            </div>
            <bdi dir="ltr" className="min-w-12 rounded bg-ink px-1 py-1.5 text-center leading-[18px] text-bone">{money(entry.price, entry.currency)}</bdi>
          </li>
        ))}
      </ul>
      {entries.length > 5 && <div className="border-t border-border text-center">
        <Button variant="Tertiary" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>{expanded ? "عرض أقل" : "عرض المزيد"}</Button>
      </div>}
    </section>
  );
}
