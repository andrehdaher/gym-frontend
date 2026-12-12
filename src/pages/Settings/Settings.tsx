import { useState } from "react";
import type { SubscriptionPlan } from "../../types/settings";
import ConfirmationDialog from "../../components/common/ConfirmationDialog";
import ClubInformation from "../../components/settings/ClubInformation";
import CurrencyPricesModal from "../../components/settings/CurrencyPricesModal";
import EditPackageModal from "../../components/settings/EditPackageModal";
import GeneralSettings from "../../components/settings/GeneralSettings";
import SettingsHeader from "../../components/settings/SettingsHeader";
import SubscriptionPackages from "../../components/settings/SubscriptionPackages";
import useSettingsForm from "../../hooks/useSettingsForm";
import usePackageForm from "../../hooks/usePackageForm";
import useUnsavedChanges from "../../hooks/useUnsavedChanges";

export default function Settings() {
  const form = useSettingsForm();
  const [plan, setPlan] = useState<SubscriptionPlan>();

  return (
    <div className="flex flex-col gap-6 wrap-anywhere text-start lg:max-xl:p-2">
      <SettingsHeader
        editing={form.editing}
        canSave={form.canSave}
        onEdit={form.edit}
        onSave={form.save}
      />
      <ClubInformation form={form} />
      <SubscriptionPackages onEdit={setPlan} />
      <GeneralSettings form={form} />
      {form.pending && (
        <CurrencyPricesModal
          currency={form.pending}
          onAccept={form.acceptPrices}
          onClose={form.cancelPrices}
        />
      )}
      {plan ? (
        <PackageEditor plan={plan} dirty={form.dirty} onClose={() => setPlan(undefined)} />
      ) : (
        <NavigationGuard dirty={form.dirty || !!form.pending} />
      )}
    </div>
  );
}

function PackageEditor({ plan, dirty, onClose }: { plan: SubscriptionPlan; dirty: boolean; onClose: () => void }) {
  const form = usePackageForm(plan, onClose);

  return (
    <>
      <EditPackageModal form={form} onClose={onClose} />
      <NavigationGuard dirty={dirty || form.dirty} />
    </>
  );
}

function NavigationGuard({ dirty }: { dirty: boolean }) {
  const blocker = useUnsavedChanges(dirty);

  return (
    <ConfirmationDialog
      isOpen={blocker.state === "blocked"}
      title="لديك تغييرات غير محفوظة"
      description="هل تريد مغادرة الصفحة وتجاهل التغييرات التي أجريتها؟"
      destructive
      confirmLabel="تجاهل التغييرات"
      cancelLabel="متابعة التعديل"
      onClose={() => blocker.reset?.()}
      onConfirm={() => blocker.proceed?.()}
    />
  );
}
