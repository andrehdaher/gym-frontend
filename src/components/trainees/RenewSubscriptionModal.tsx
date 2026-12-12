import { usePackageOptions } from "../../hooks/useSettings";
import { useEffect, useId, useRef, useState } from "react";
import { Info } from "lucide-react";
import Modal from "../common/Modal";
import Input from "../common/Input";
import Button from "../common/Button";
import FormChoice from "../common/FormChoice";
import { formatExpiryDate, formatLocalDate, getPackageLabel, getSubscriptionDates } from "../../functions/trainees";
import type { Trainee } from "../../types/trainee";

interface Props {
  trainee: Trainee | null;
  onClose: () => void;
  onConfirm: (packageType: Trainee["package"], startDate: string, expiryDate: string) => void;
}

export default function RenewSubscriptionModal({ trainee, onClose, onConfirm }: Props) {
  return <RenewForm key={trainee?.id ?? "closed"} trainee={trainee} onClose={onClose} onConfirm={onConfirm} />;
}

function RenewForm({ trainee, onClose, onConfirm }: Props) {
  const options = usePackageOptions();
  const [packageType, setPackageType] = useState<Trainee["package"] | "">("");
  const [startDate, setStartDate] = useState(formatLocalDate(new Date()));
  const [confirmedDetails, setConfirmedDetails] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const cancelRef = useRef<HTMLButtonElement>(null);
  const confirmRef = useRef<HTMLButtonElement>(null);
  const submitRef = useRef<HTMLButtonElement>(null);
  const confirmationTitleId = useId();
  const confirmationDescriptionId = useId();
  const validStart = /^\d{4}-\d{2}-\d{2}$/.test(startDate) && !Number.isNaN(new Date(`${startDate}T00:00:00`).getTime());
  const dates = packageType && validStart ? getSubscriptionDates(packageType, new Date(`${startDate}T00:00:00`)) : null;

  useEffect(() => {
    if (confirming) cancelRef.current?.focus();
  }, [confirming]);

  const cancelConfirmation = () => {
    setConfirming(false);
    submitRef.current?.focus();
  };
  const close = () => {
    if (confirming) { cancelConfirmation(); return; }
    onClose();
  };
  const confirm = () => {
    if (!trainee || !packageType || !dates || !confirmedDetails) return;
    onConfirm(packageType, dates.startDate, dates.expiryDate);
    setConfirming(false);
  };

  return (
    <Modal isOpen={trainee !== null} onClose={close} size="wide"
      title="تجديد الاشتراك" description="راجع بيانات المتدرب وحدد مدة الاشتراك الجديدة"
      overlay={confirming && <div role="alertdialog" aria-modal="true" aria-labelledby={confirmationTitleId}
        aria-describedby={confirmationDescriptionId}
        onKeyDown={(event) => {
          if (event.key === "Escape") { event.preventDefault(); event.stopPropagation(); cancelConfirmation(); }
          if (event.key === "Tab" && event.shiftKey && document.activeElement === cancelRef.current) {
            event.preventDefault(); confirmRef.current?.focus();
          } else if (event.key === "Tab" && !event.shiftKey && document.activeElement === confirmRef.current) {
            event.preventDefault(); cancelRef.current?.focus();
          }
        }}
        className="absolute left-1/2 top-0 z-50 w-[calc(100vw-2rem)] max-w-[476px] -translate-x-1/2 rounded-xl border border-border bg-white p-6 text-heading shadow-lg md:-top-4">
        <Info size={24} className="text-primary" aria-hidden="true" />
        <h3 id={confirmationTitleId} className="mt-5 text-xl font-medium leading-7 md:text-2xl">هل أنت متأكد من تجديد اشتراك المتدرب؟</h3>
        <p id={confirmationDescriptionId} className="mt-3 text-sm text-muted">راجع بيانات المتدرب قبل المتابعة.</p>
        <div className="mt-6 flex flex-wrap gap-2">
          <Button ref={cancelRef} variant="Outline" type="button" onClick={cancelConfirmation}>إلغاء</Button>
          <Button ref={confirmRef} variant="Primary" type="button" onClick={confirm}>تأكيد التجديد</Button>
        </div>
      </div>}>
      <div className="space-y-4">
        {trainee && <section className="rounded-lg border border-border p-4 text-sm md:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-bold text-heading">تجديد اشتراك {trainee.name}</h3>
              <p className="mt-2 text-xs text-muted">الاشتراك الحالي: {trainee.purchase?.packageName ?? getPackageLabel(trainee.package)} · ينتهي في {formatExpiryDate(trainee.expiryDate)}</p>
            </div>
            <span className="rounded-full border border-border bg-surface px-3 py-1 text-xs text-rust">
              {trainee.status === "expired" ? "منتهي" : "قريب الانتهاء"}
            </span>
          </div>
        </section>}
        <section className="space-y-5 rounded-lg border border-border p-4 md:p-6">
          <h3 className="font-medium text-heading">معلومات الباقة</h3>
          <div className="grid gap-4 md:grid-cols-3">
            <Input kind="select" label="الباقة المختارة" required value={packageType}
              placeholder="اختر باقة الاشتراك"
              options={options}
              onChange={(value) => { setPackageType(value as Trainee["package"] | ""); setConfirmedDetails(false); }} />
            <Input kind="date" label="بداية الاشتراك" required value={startDate}
              onChange={(value) => { setStartDate(value); setConfirmedDetails(false); }} />
            <Input kind="date" label="نهاية الاشتراك" readOnly value={dates?.expiryDate ?? ""} />
          </div>
          <FormChoice label="أؤكد بيانات الباقة وموعد بدء التجديد" checked={confirmedDetails} onChange={setConfirmedDetails} />
          <div className="flex flex-wrap gap-3">
            <Button ref={submitRef} variant="Primary" type="button" disabled={!dates || !confirmedDetails}
              onClick={() => setConfirming(true)}>تجديد الاشتراك</Button>
            <Button variant="Outline" type="button" onClick={onClose}>إلغاء</Button>
          </div>
        </section>
      </div>
    </Modal>
  );
}
