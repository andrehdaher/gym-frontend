import { currencies, zones } from "../../constants/settings";
import type useSettingsForm from "../../hooks/useSettingsForm";
import type { CurrencyCode, GeneralSettings as Preferences } from "../../types/settings";
import FormChoice from "../common/FormChoice";
import Input from "../common/Input";

export default function GeneralSettings({ form }: { form: ReturnType<typeof useSettingsForm> }) {
  const { editing, preferences, setPreferences, chooseCurrency } = form;
  return <section className="flex flex-col gap-5 rounded-lg border border-border p-4 md:p-6 lg:p-8">
    <h2 className="text-lg font-medium">الإعدادات العامة</h2>
    <div className="grid gap-6 sm:grid-cols-2 md:max-lg:grid-cols-1 [&_button[aria-haspopup]]:h-10 [&_label]:text-base">
      <Input kind="select" label="المنطقة الزمنية" disabled={!editing} value={preferences.timezone} options={zones}
        onChange={value => setPreferences({ ...preferences, timezone: value as Preferences["timezone"] })} />
      <Input kind="select" label="العملة" disabled={!editing} value={preferences.currency} options={currencies}
        onChange={value => chooseCurrency(value as CurrencyCode)} />
    </div>
    <FormChoice type="switch" label="تذكيرات البريد للاشتراكات القريبة من الانتهاء" className="max-w-full align-top"
      disabled={!editing} checked={preferences.emailReminders} onChange={emailReminders => setPreferences({ ...preferences, emailReminders })} />
  </section>;
}
