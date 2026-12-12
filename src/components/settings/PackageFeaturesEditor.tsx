import { Check, Plus, Trash2 } from "lucide-react";
import type usePackageForm from "../../hooks/usePackageForm";
import Button from "../common/Button";
import Input from "../common/Input";

export default function PackageFeaturesEditor({ form }: { form: ReturnType<typeof usePackageForm> }) {
  const full = form.features.length >= 6;
  return <section className="space-y-2">
    <h3 className="font-medium">مزايا الباقة <span className="text-danger">*</span></h3>
    <form className="flex items-start gap-3" onSubmit={event => { event.preventDefault(); form.add(); }}>
      <Input className="flex-1" ariaLabel="ميزة جديدة" placeholder="أدخل اسم الميزة الجديدة" disabled={full}
        value={form.text} onChange={form.setText} error={form.featureError} />
      <Button type="submit" variant="Outline" className="size-10 px-0!" aria-label="إضافة ميزة"
        disabled={full || !form.text.trim() || !!form.featureError}><Plus size={16} aria-hidden /></Button>
    </form>
    <ul className="space-y-2">
      {form.features.map(feature => <li key={feature} className="flex min-h-10 items-center gap-2 rounded-md border border-border ps-3 text-sm">
        <Check size={16} className="shrink-0 text-primary" aria-hidden />
        <span className="min-w-0 flex-1 wrap-anywhere">{feature}</span>
        <Button iconOnly variant="Tertiary" aria-label={"حذف " + feature} disabled={form.features.length === 1}
          icon={<Trash2 />} onClick={() => form.remove(feature)} className="shrink-0 text-rust" />
      </li>)}
    </ul>
  </section>;
}
