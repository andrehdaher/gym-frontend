import { Mail, Phone } from "lucide-react";
import type useSettingsForm from "../../hooks/useSettingsForm";
import Input from "../common/Input";

export default function ClubInformation({ form }: { form: ReturnType<typeof useSettingsForm> }) {
  const { info, setInfo, errors, editing } = form;
  return <section className="space-y-6 rounded-lg border border-border p-4 md:p-6 lg:p-8">
    <h2 className="text-lg font-medium">بيانات النادي</h2>
    <div className="grid gap-6 min-[600px]:grid-cols-2 md:max-lg:grid-cols-1 [&_label]:text-base [&_label]:leading-[25px] lg:[&>div]:min-h-20">
      <Input label="اسم النادي" required disabled={!editing} value={info.name} error={errors.name}
        onChange={name => setInfo({ ...info, name })} />
      <Input kind="email" label="البريد الإلكتروني" required disabled={!editing} value={info.email} error={errors.email}
        leadingIcon={<Mail size={16} />} onChange={email => setInfo({ ...info, email })} />
      <Input kind="tel" label="رقم الهاتف" required disabled={!editing} value={info.phone} error={errors.phone}
        className="[&_input]:[direction:ltr] rtl:[&_input]:text-right rtl:[&_input]:ps-3! rtl:[&_input]:pe-10!"
        leadingIcon={<Phone size={16} />} onChange={phone => setInfo({ ...info, phone })} />
      <Input label="العنوان" disabled={!editing} value={info.address} onChange={address => setInfo({ ...info, address })} />
    </div>
  </section>;
}
