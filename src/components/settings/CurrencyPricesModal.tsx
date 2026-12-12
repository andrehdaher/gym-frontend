import { useState } from "react";
import useSettings from "../../hooks/useSettings";
import { parsePrice } from "../../functions/currency";
import type { CurrencyCode, Prices } from "../../types/settings";
import Input from "../common/Input";
import Modal from "../common/Modal";
import Button from "../common/Button";

interface Props {
  currency: CurrencyCode;
  onClose: () => void;
  onAccept: (prices: Prices) => void;
}

export default function CurrencyPricesModal({ currency, onClose, onAccept }: Props) {
  const { packages } = useSettings();
  const [values, setValues] = useState({ monthly: "", semiAnnual: "", annual: "" });
  const plans = Object.values(packages);
  const valid = plans.every(plan => parsePrice(values[plan.id], currency));

  return <Modal isOpen onClose={onClose} title="تحديد أسعار الباقات بالليرة السورية"
    description="أدخل أسعار الباقات الثلاث. ستُعتمد الأسعار عند حفظ الإعدادات.">
    <form className="space-y-4" onSubmit={event => {
      event.preventDefault();
      if (valid) onAccept(Object.fromEntries(plans.map(plan => [plan.id, parsePrice(values[plan.id], currency)])) as Prices);
    }}>
      {plans.map(({ id, name }) => <Input key={id} required label={name} inputMode="numeric" value={values[id]}
        error={values[id] && !parsePrice(values[id], currency) ? "أدخل عددًا صحيحًا موجبًا" : undefined}
        onChange={value => setValues({ ...values, [id]: value })} />)}
      <div className="flex gap-3">
        <Button type="submit" disabled={!valid}>تأكيد الأسعار</Button>
        <Button variant="Outline" onClick={onClose}>إلغاء</Button>
      </div>
    </form>
  </Modal>;
}
