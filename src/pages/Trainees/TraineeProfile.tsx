import { useState } from "react";
import { Link, useParams } from "react-router";
import Modal from "../../components/common/Modal";
import SubscriptionStatus from "../../components/dashboard/SubscriptionStatus";
import { formatExpiryDate } from "../../functions/trainees";
import { useGymStore } from "../../store/GymStore";
import type { PackageId } from "../../store/GymStore";
import type { Trainee } from "../../types/trainee";

export default function TraineeProfile() {
  const { id } = useParams();
  const { trainees, packages, renewSubscription, updateTrainee } = useGymStore();
  const trainee = trainees.find((item) => item.id === id);
  const [open, setOpen] = useState(false);
  const [packageId, setPackageId] = useState<PackageId>(trainee?.package ?? "monthly");
  const [message, setMessage] = useState("");
  const [editing, setEditing] = useState<Trainee | null>(null);
  if (!trainee) return <div className="space-y-4"><h1 className="text-2xl">المتدرب غير موجود</h1><Link className="text-primary" to="/trainees">العودة للمتدربين</Link></div>;
  const selectedPackage = packages.find((item) => item.id === packageId);
  return <div className="space-y-6">
    <Link to="/trainees" className="text-sm text-muted">المتدربين و الاشتراكات / ملف المتدرب</Link>
    <div className="flex min-h-[76px] flex-wrap items-center justify-between gap-4"><h1 className="text-[28px] font-medium leading-[44px]">ملف المتدرب</h1><div className="flex gap-3"><button onClick={() => setEditing({ ...trainee })} className="h-10 rounded-md bg-primary px-4 text-sm text-white">تعديل البيانات</button><button onClick={() => setOpen(true)} className="h-10 rounded-md border border-border px-4 text-sm">تجديد الاشتراك</button></div></div>
    {message && <p role="status" className="rounded-md border border-green-200 bg-green-50 p-4 text-success">{message}</p>}
    <div className="space-y-6">
      <section className="flex min-h-[126px] flex-wrap items-center justify-between gap-4 rounded-lg border border-border bg-white p-6"><div><h2 className="text-lg font-medium">اشتراك {trainee.name}</h2><p className="mt-2 text-sm text-muted">الاشتراك الحالي: {packages.find((item) => item.id === trainee.package)?.name} · ينتهي في {formatExpiryDate(trainee.expiryDate)}</p></div><SubscriptionStatus status={trainee.status} /></section>
      <section className="min-h-[112px]"><h2 className="mb-4 text-lg font-medium leading-7">معلومات المتدرب</h2><div className="grid gap-6 sm:grid-cols-2"><div><p className="mb-2 text-[13px] leading-5">الاسم الكامل</p><p className="flex h-10 items-center rounded-md border border-border-strong bg-surface-subtle px-3 text-sm">{trainee.name}</p></div><div><p className="mb-2 text-[13px] leading-5">رقم الجوال</p><p dir="ltr" className="flex h-10 items-center rounded-md border border-border-strong bg-surface-subtle px-3 text-sm">{trainee.phone}</p></div></div></section>
      <section className="min-h-[178px] rounded-lg border border-border bg-white p-6"><h2 className="mb-5 text-lg font-medium leading-7">معلومات الباقة</h2><div className="grid gap-6 sm:grid-cols-3"><div><p className="mb-2 text-[13px]">الباقة المختارة</p><p className="flex h-10 items-center rounded-md border border-border-strong bg-surface-subtle px-3 text-sm">{packages.find((item) => item.id === trainee.package)?.name}</p></div><div><p className="mb-2 text-[13px]">بداية الاشتراك</p><p className="flex h-10 items-center rounded-md border border-border-strong bg-surface-subtle px-3 text-sm">{trainee.startDate ? formatExpiryDate(trainee.startDate) : "—"}</p></div><div><p className="mb-2 text-[13px]">نهاية الاشتراك</p><p className="flex h-10 items-center rounded-md border border-border-strong bg-surface-subtle px-3 text-sm">{formatExpiryDate(trainee.expiryDate)}</p></div></div></section>
    </div>
    <section className="min-h-[346px] overflow-hidden rounded-lg border border-border bg-white"><h2 className="flex h-12 items-center border-b border-border bg-surface-subtle px-4 text-sm font-medium">سجل الاشتراكات</h2>{(trainee.history ?? []).length ? [...(trainee.history ?? [])].reverse().map((item, index) => <div key={`${item.startDate}-${index}`} className="flex min-h-[58px] items-center justify-between border-b border-border px-4"><div><p className="text-sm font-medium">{packages.find((pack) => pack.id === item.package)?.name}</p><p className="text-xs text-muted">{formatExpiryDate(item.startDate)} — {formatExpiryDate(item.expiryDate)}</p></div><span className="rounded bg-heading px-3 py-1 text-xs text-white">{item.price.toLocaleString("ar-SY")}</span></div>) : <p className="p-5 text-muted">لا يوجد سجل اشتراكات سابق</p>}</section>
    <Modal isOpen={Boolean(editing)} onClose={() => setEditing(null)} title="تعديل بيانات المتدرب">{editing && <form className="space-y-4" onSubmit={(event) => { event.preventDefault(); if (editing.name.trim().length < 2 || !/^\+?[0-9]{8,15}$/.test(editing.phone)) return; updateTrainee(editing); setEditing(null); setMessage("تم حفظ بيانات المتدرب"); }}><label className="block text-sm">الاسم الكامل<input className="mt-2 w-full rounded-md border border-border p-3" value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} required /></label><label className="block text-sm">رقم الجوال<input className="mt-2 w-full rounded-md border border-border p-3" value={editing.phone} onChange={(e) => setEditing({ ...editing, phone: e.target.value })} required /></label><button className="rounded-md bg-primary px-5 py-3 text-white">حفظ التغييرات</button></form>}</Modal>
    <Modal isOpen={open} onClose={() => setOpen(false)} title="تجديد اشتراك متدرب" description={`تجديد اشتراك ${trainee.name}`}><div className="space-y-4"><label className="block text-sm">الباقة<select className="mt-2 w-full rounded-md border border-border p-3" value={packageId} onChange={(e) => setPackageId(e.target.value as PackageId)}>{packages.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label><p className="text-sm text-muted">المدة: {selectedPackage?.durationMonths} شهر · السعر: {selectedPackage?.price.toLocaleString("ar-SY")}</p><div className="flex gap-3"><button className="rounded-md bg-primary px-5 py-3 text-white" onClick={() => { renewSubscription(trainee.id, packageId); setOpen(false); setMessage("تم تجديد الاشتراك بنجاح"); }}>تأكيد التجديد</button><button className="rounded-md border border-border px-5 py-3" onClick={() => setOpen(false)}>إلغاء</button></div></div></Modal>
  </div>;
}
