import { Save, SquarePen } from "lucide-react";
import Button from "../common/Button";

interface Props {
  editing: boolean;
  canSave: boolean;
  onEdit: () => void;
  onSave: () => void;
}

export default function SettingsHeader({ editing, canSave, onEdit, onSave }: Props) {
  return <header className="flex flex-wrap items-center justify-between gap-6">
    <div className="space-y-2">
      <h1 className="text-2xl font-medium md:text-[30px] md:leading-11">الإعدادات</h1>
      <p className="text-sm font-medium leading-6 text-muted">إدارة بيانات النادي والباقات وتنبيهات التجديد</p>
    </div>
    <div className="grid w-full gap-3 min-[360px]:grid-cols-2 sm:flex sm:w-auto lg:gap-6">
      <Button onClick={onEdit} className="sm:min-w-35"><SquarePen size={16} aria-hidden />تعديل البيانات</Button>
      <Button onClick={onSave} disabled={!canSave} variant={editing ? "Outline" : "Secondary"}
        className={editing ? "sm:min-w-36" : "disabled:bg-bone! sm:min-w-[142px]"}>
        <Save size={16} aria-hidden />حفظ التغييرات
      </Button>
    </div>
  </header>;
}
