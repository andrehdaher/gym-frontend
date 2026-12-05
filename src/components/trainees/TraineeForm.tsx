import { useState } from "react";
import type { FormEvent } from "react";
import { useGymStore } from "../../store/GymStore";
import type { PackageId } from "../../store/GymStore";

interface TraineeFormProps {
  onSaved: () => void;
  onCancel: () => void;
}

const fieldClass = "mt-2 h-10 w-full rounded-md border border-border-strong bg-white px-3 text-sm outline-none focus:border-primary";

export default function TraineeForm({ onSaved, onCancel }: TraineeFormProps) {
  const { addTrainee, packages } = useGymStore();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [packageId, setPackageId] = useState<PackageId>("monthly");
  const [startDate, setStartDate] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [error, setError] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (name.trim().length < 2 || !/^\+?[0-9]{8,15}$/.test(phone.trim()) || !startDate || !expiryDate || expiryDate < startDate || !confirmed) {
      setError("يرجى إدخال بيانات صحيحة وتأكيدها، على أن يكون تاريخ الانتهاء بعد البداية.");
      return;
    }
    addTrainee({ name: name.trim(), phone: phone.trim(), package: packageId, startDate, expiryDate });
    onSaved();
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-6 rounded-lg border border-border p-6 md:min-h-[422px] md:p-8">
      <section className="space-y-4">
        <h3 className="text-lg font-medium leading-7">معلومات المتدرب</h3>
        <div className="grid gap-6 sm:grid-cols-2">
          <label className="text-sm leading-5">الاسم الكامل<input className={fieldClass} value={name} onChange={(event) => setName(event.target.value)} required /></label>
          <label className="text-sm leading-5">رقم الجوال<input dir="ltr" className={fieldClass} value={phone} onChange={(event) => setPhone(event.target.value)} required /></label>
        </div>
      </section>
      <section className="space-y-4">
        <h3 className="text-lg font-medium leading-7">معلومات الباقة</h3>
        <div className="grid gap-6 sm:grid-cols-3">
          <label className="text-sm leading-5">الباقة المختارة<select className={fieldClass} value={packageId} onChange={(event) => setPackageId(event.target.value as PackageId)}>{packages.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
          <label className="text-sm leading-5">بداية الاشتراك<input type="date" className={fieldClass} value={startDate} onChange={(event) => setStartDate(event.target.value)} required /></label>
          <label className="text-sm leading-5">نهاية الاشتراك<input type="date" className={fieldClass} value={expiryDate} onChange={(event) => setExpiryDate(event.target.value)} required /></label>
        </div>
      </section>
      {error && <p role="alert" className="text-sm text-danger">{error}</p>}
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" className="h-5 w-5 accent-primary" checked={confirmed} onChange={(event) => setConfirmed(event.target.checked)} />أؤكد صحة بيانات المتدرب</label>
      <div className="flex gap-3"><button className="h-10 rounded-md bg-primary px-4 text-sm text-white">إضافة متدرب</button><button type="button" onClick={onCancel} className="h-10 rounded-md border border-border-strong px-4 text-sm">إلغاء</button></div>
    </form>
  );
}
