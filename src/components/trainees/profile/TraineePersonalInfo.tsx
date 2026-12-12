import { Phone, UserRound } from "lucide-react";
import Input from "../../common/Input";
import type { TraineePersonalData } from "../../../types/trainee";

interface Props {
  values: TraineePersonalData;
  editing: boolean;
  nameError?: string;
  phoneError?: string;
  onChange: (field: keyof TraineePersonalData, value: string) => void;
}

export default function TraineePersonalInfo({ values, editing, nameError, phoneError, onChange }: Props) {
  return (
    <section className="space-y-4">
      <h2 className="text-lg font-medium">معلومات المتدرب</h2>
      <div className="grid gap-4 md:grid-cols-2 lg:gap-6 [&_label]:text-base">
        <Input label="الاسم الكامل" required disabled={!editing} value={values.name} autoComplete="name"
          leadingIcon={<UserRound size={16} />} error={editing ? nameError : undefined} onChange={(value) => onChange("name", value)} />
        <Input label="رقم الجوال" kind="tel" required disabled={!editing} value={values.phone} autoComplete="tel"
          className="[&_input]:[direction:ltr] rtl:[&_input]:text-right rtl:[&_input]:ps-3! rtl:[&_input]:pe-10!"
          leadingIcon={<Phone size={16} />} error={editing ? phoneError : undefined} onChange={(value) => onChange("phone", value)} />
      </div>
    </section>
  );
}
