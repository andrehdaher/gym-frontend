import { CreditCard, Save, SquarePen } from "lucide-react";
import Button from "../../common/Button";
import { canRenewSubscription } from "../../../functions/trainees";
import type { Trainee } from "../../../types/trainee";

interface Props {
  trainee: Trainee;
  editing: boolean;
  canSave: boolean;
  onEdit: () => void;
  onRenew: () => void;
}

export default function TraineeProfileHeader({ trainee, editing, canSave, onEdit, onRenew }: Props) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-6">
      <div className="min-w-0 flex-auto space-y-2 xl:flex-1">
        <h1 className="text-2xl font-medium md:text-[30px] md:leading-11">ملف المتدرب</h1>
        <p className="text-sm font-medium leading-6 text-muted">عرض بيانات <bdi>{trainee.name}</bdi> وتعديل باقة اشتراكه</p>
      </div>
      <div className="grid w-full grid-cols-[repeat(auto-fit,minmax(140px,1fr))] gap-3 sm:flex sm:w-auto sm:flex-wrap xl:gap-6">
        <Button onClick={onEdit} className="xl:min-w-35"><SquarePen size={16} aria-hidden="true" />تعديل البيانات</Button>
        {canRenewSubscription(trainee.status) && (
          <Button onClick={onRenew} className="bg-ink! hover:bg-ink/85! xl:min-w-[145px]"><CreditCard size={16} aria-hidden="true" />تجديد الاشتراك</Button>
        )}
        <Button type="submit" variant={editing ? "Outline" : "Secondary"} disabled={!canSave}
          className={editing ? "xl:min-w-36" : "disabled:bg-bone! xl:min-w-[142px]"}>
          <Save size={16} aria-hidden="true" />حفظ التغييرات
        </Button>
      </div>
    </header>
  );
}
