import { useState } from "react";
import useSettings from "../../hooks/useSettings";
import type { SubscriptionPlan } from "../../types/settings";
import { useToast } from "../common/Toast";
import ConfirmationDialog from "../common/ConfirmationDialog";
import SubscriptionPackageCard from "./SubscriptionPackageCard";

export default function SubscriptionPackages({ onEdit }: { onEdit: (plan: SubscriptionPlan) => void }) {
  const { packages, general, setPackageActive } = useSettings();
  const [target, setTarget] = useState<SubscriptionPlan>();
  const { showToast } = useToast();
  const plans = Object.values(packages);

  function toggle(plan: SubscriptionPlan) {
    setPackageActive(plan.id, !plan.isActive);
    setTarget(undefined);
    showToast({ tone: "success", title: plan.isActive ? "تم تعطيل الباقة بنجاح" : "تم تفعيل الباقة بنجاح", description: plan.name });
  }

  function request(plan: SubscriptionPlan) {
    if (!plan.isActive) return toggle(plan);
    if (!plans.some(other => other.id !== plan.id && other.isActive)) {
      showToast({ tone: "warning", title: "يجب أن تبقى باقة اشتراك واحدة على الأقل مفعّلة" });
      return;
    }
    setTarget(plan);
  }

  return <section className="@container flex flex-col gap-5 rounded-lg border border-border p-4 md:p-6 lg:px-8 lg:py-10">
    <h2 className="text-lg font-medium">باقات الاشتراك</h2>
    <div className="grid w-full max-w-[1048px] gap-6 @min-[540px]:grid-cols-2 @min-[840px]:grid-cols-3 @min-[1048px]:grid-cols-[320px_324px_324px]">
      {plans.map(plan => <SubscriptionPackageCard key={plan.id} plan={plan} currency={general.currency}
        onEdit={() => onEdit(plan)} onToggle={() => request(plan)} />)}
    </div>
    <ConfirmationDialog isOpen={!!target} onClose={() => setTarget(undefined)} onConfirm={() => target && toggle(target)}
      title={`تعطيل ${target?.name}؟`} confirmLabel="تعطيل الباقة" destructive
      description="لن تكون هذه الباقة متاحة عند إضافة متدرب أو تجديد اشتراك، ولن تتأثر الاشتراكات الحالية." />
  </section>;
}
