import { money, purchase } from "../../../functions/currency";
import { CalendarDays } from "lucide-react";
import Input from "../../common/Input";
import { subscriptionPackages } from "../../../constants/subscriptionPackages";
import { formatPackageDate } from "../../../functions/trainees";
import type { Trainee } from "../../../types/trainee";

export default function TraineePackageInfo({ trainee }: { trainee: Trainee }) {
  const { packageName: label, price, currency } = trainee.purchase ?? purchase(subscriptionPackages[trainee.package], "USD");
  return (
    <section className="space-y-4 rounded-lg border border-border p-4 md:p-6 lg:p-8">
      <h2 className="text-lg font-medium">معلومات الباقة</h2>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6 [&_label]:text-base">
        <Input kind="select" label="الباقة المختارة" disabled value={trainee.package}
          className="[&_button]:h-10 [&_button]:flex-row-reverse [&_button]:justify-end [&_button]:gap-2 [&_button]:opacity-100"
          options={[{ value: trainee.package, label: `${label} — \u2066${money(price, currency)}\u2069` }]} />
        <Input label="بداية الاشتراك" disabled value={formatPackageDate(trainee.startDate)} leadingIcon={<CalendarDays size={16} />} />
        <Input label="نهاية الاشتراك" disabled value={formatPackageDate(trainee.expiryDate)} leadingIcon={<CalendarDays size={16} />} />
      </div>
    </section>
  );
}
