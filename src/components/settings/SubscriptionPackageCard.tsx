import { Check } from "lucide-react";
import { money, purchase } from "../../functions/currency";
import { subscriptionMonths } from "../../functions/trainees";
import type { CurrencyCode, SubscriptionPlan } from "../../types/settings";
import Button from "../common/Button";
import FormChoice from "../common/FormChoice";

interface Props {
  plan: SubscriptionPlan;
  currency: CurrencyCode;
  onEdit: () => void;
  onToggle: () => void;
}

export default function SubscriptionPackageCard({ plan, currency, onEdit, onToggle }: Props) {
  const months = subscriptionMonths[plan.id];
  return <article className={`flex min-h-88 min-w-0 flex-col justify-between gap-5 rounded-lg border border-border p-5 shadow-[0_4px_12px_#15151a1f] xl:p-6 ${plan.isActive ? "bg-white" : "bg-surface-subtle text-muted"}`}>
    <div className="space-y-5">
      <div className="space-y-2">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-medium">{plan.name}</h3>
          <FormChoice type="switch" aria-label={"تفعيل " + plan.name} checked={plan.isActive} onChange={onToggle} />
        </div>
        <p className="text-[30px] font-medium leading-11"><bdi>{money(purchase(plan, currency).price, currency)}</bdi></p>
        <p className="text-sm leading-6 text-muted">اشتراك لمدة {months === 1 ? "شهر واحد" : months === 6 ? "6 أشهر" : "12 شهرًا"}</p>
      </div>
      <ul className="space-y-2 text-sm font-medium leading-6">
        {plan.features.map(feature => <li key={feature} className="flex items-start gap-2">
          <Check size={16} className="mt-1 shrink-0 text-primary" aria-hidden />{feature}
        </li>)}
      </ul>
    </div>
    <Button variant="Outline" onClick={onEdit} className="min-w-26 self-start">تعديل الباقة</Button>
  </article>;
}
