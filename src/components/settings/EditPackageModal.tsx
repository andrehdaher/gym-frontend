import { useState } from "react";
import { Banknote, Package } from "lucide-react";
import type usePackageForm from "../../hooks/usePackageForm";
import Button from "../common/Button";
import ConfirmationDialog from "../common/ConfirmationDialog";
import Input from "../common/Input";
import Modal from "../common/Modal";
import PackageFeaturesEditor from "./PackageFeaturesEditor";

interface Props {
  form: ReturnType<typeof usePackageForm>;
  onClose: () => void;
}

export default function EditPackageModal({ form, onClose }: Props) {
  const [confirm, setConfirm] = useState(false);
  const cancel = () => form.dirty ? setConfirm(true) : onClose();
  return <>
    <Modal isOpen onClose={cancel} size="package" title="معلومات الباقة" description="عدل بيانات الباقة وأضف ميزات جديدة">
      <div className="space-y-6 rounded-lg border border-border p-3 sm:p-8">
        <div className="space-y-4">
          <h3 className="text-lg font-medium">معلومات الباقة</h3>
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
            <Input label="اسم الباقة" required value={form.name} onChange={form.setName} error={form.nameError} leadingIcon={<Package size={16} />} />
            <Input label={"سعر الباقة (" + form.currency + ")"} required inputMode="decimal" value={form.amount}
              onChange={form.setAmount} error={form.priceError} leadingIcon={<Banknote size={16} />} />
          </div>
        </div>
        <PackageFeaturesEditor form={form} />
        <div className="flex flex-wrap gap-3">
          <Button disabled={!form.canSave} onClick={form.save}>تعديل الباقة</Button>
          <Button variant="Outline" onClick={cancel}>إلغاء</Button>
        </div>
      </div>
    </Modal>
    <ConfirmationDialog isOpen={confirm} title="تجاهل تعديلات الباقة؟" onClose={() => setConfirm(false)}
      onConfirm={onClose} destructive confirmLabel="تجاهل التغييرات" cancelLabel="متابعة التعديل" />
  </>;
}
