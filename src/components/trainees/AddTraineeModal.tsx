import Button from "../common/Button";
import { useEffect, useId, useRef, useState } from "react";
import type { FormEvent } from "react";

import { UserRound, Phone, Info } from "lucide-react";

import Modal from "../common/Modal";
import Input from "../common/Input";

import { getSubscriptionDates } from "../../functions/trainees";

import type { Trainee, NewTrainee } from "../../types/trainee";

interface AddTraineeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (trainee: NewTrainee) => void;
}

const AddTraineeModal = ({ isOpen, onClose, onAdd }: AddTraineeModalProps) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const [packageType, setPackageType] = useState<Trainee["package"] | "">("");

  const [confirmed, setConfirmed] = useState(false);
  const [error, setError] = useState("");
  const [pendingTrainee, setPendingTrainee] = useState<NewTrainee | null>(null);
  const [confirmationPosition, setConfirmationPosition] = useState({
    top: 16,
    left: 0,
  });
  const submitButtonRef = useRef<HTMLButtonElement>(null);
  const cancelConfirmationRef = useRef<HTMLButtonElement>(null);
  const confirmButtonRef = useRef<HTMLButtonElement>(null);
  const wasConfirmationOpen = useRef(false);
  const confirmationTitleId = useId();
  const confirmationDescriptionId = useId();

  const dates = packageType ? getSubscriptionDates(packageType) : null;

  useEffect(() => {
    const isConfirmationOpen = pendingTrainee !== null;

    if (isConfirmationOpen) {
      cancelConfirmationRef.current?.focus();
    } else if (wasConfirmationOpen.current && isOpen) {
      submitButtonRef.current?.focus();
    }

    wasConfirmationOpen.current = isConfirmationOpen;
  }, [isOpen, pendingTrainee]);

  const resetForm = () => {
    setName("");
    setPhone("");
    setPackageType("");
    setConfirmed(false);
    setError("");
    setPendingTrainee(null);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError("");

    if (!name.trim()) {
      setError("يرجى إدخال الاسم الكامل");
      return;
    }

    const normalizedPhone = phone
      .trim()
      .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)))
      .replace(/[\s-]/g, "");

    if (!/^\+?\d{7,15}$/.test(normalizedPhone)) {
      setError("يرجى إدخال رقم جوال صحيح");
      return;
    }

    if (!packageType || !dates) {
      setError("يرجى اختيار باقة الاشتراك");
      return;
    }

    if (!confirmed) {
      setError("يرجى تأكيد صحة بيانات المتدرب");
      return;
    }

    const dialog = event.currentTarget.closest("dialog");
    const bounds = dialog?.getBoundingClientRect();
    const panelWidth = Math.min(352, window.innerWidth - 32);
    const centeredLeft = bounds
      ? bounds.left + bounds.width / 2 - 10
      : window.innerWidth / 2;

    setConfirmationPosition({
      top: Math.max(16, (bounds?.top ?? 26) - 10),
      left: Math.max(
        16 + panelWidth / 2,
        Math.min(window.innerWidth - 16 - panelWidth / 2, centeredLeft),
      ),
    });

    setPendingTrainee({
      name: name.trim(),
      phone: normalizedPhone,
      package: packageType,
      status: "active",
      startDate: dates.startDate,
      expiryDate: dates.expiryDate,
      createdAt: dates.startDate,
    });
  };

  const handleConfirmAdd = () => {
    if (!pendingTrainee) return;

    onAdd(pendingTrainee);
    handleClose();
  };

  return (
    <>
      <Modal
        isOpen={isOpen}
        onClose={pendingTrainee ? () => setPendingTrainee(null) : handleClose}
        size="wide"
        title="إضافة متدرب"
        description="أدخل بيانات المتدرب واختر باقة الاشتراك"
      >
        <form
          onSubmit={handleSubmit}
          noValidate
          inert={pendingTrainee !== null}
          className="mt-2 space-y-6 rounded-lg
                   border border-border p-4 md:p-8"
        >
          {/* Trainee Information */}
          <section className="space-y-4">
            <h3 className="text-base font-bold">معلومات المتدرب</h3>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {/* Full Name */}
              <Input
                id="trainee-name"
                name="name"
                label="الاسم الكامل"
                required
                autoComplete="off"
                value={name}
                placeholder="أدخل الاسم الكامل"
                leadingIcon={<UserRound size={18} />}
                onChange={setName}
              />

              {/* Phone Number */}
              <Input
                id="trainee-phone"
                name="phone"
                kind="tel"
                label="رقم الجوال"
                required
                autoComplete="off"
                value={phone}
                placeholder="أدخل رقم الجوال"
                leadingIcon={<Phone size={18} />}
                onChange={setPhone}
              />
            </div>
          </section>

          {/* Subscription Information */}
          <section className="space-y-4">
            <h3 className="text-base font-bold">معلومات الباقة</h3>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {/* Package */}
              <Input
                id="trainee-package"
                name="package"
                kind="select"
                label="الباقة المختارة"
                required
                value={packageType}
                placeholder="اختر باقة الاشتراك"
                options={[
                  { value: "monthly", label: "باقة شهرية" },
                  { value: "semiAnnual", label: "باقة نصف سنوية" },
                  { value: "annual", label: "باقة سنوية" },
                ]}
                onChange={(next) =>
                  setPackageType(next as Trainee["package"] | "")
                }
              />

              {/* Start Date */}
              <Input
                id="subscription-start"
                kind="date"
                label="بداية الاشتراك"
                readOnly
                dir="ltr"
                value={dates?.startDate ?? ""}
              />

              {/* Expiry Date */}
              <Input
                id="subscription-end"
                kind="date"
                label="نهاية الاشتراك"
                required
                readOnly
                dir="ltr"
                value={dates?.expiryDate ?? ""}
              />
            </div>
          </section>

          {/* Confirmation Checkbox */}
          <label
            className="flex w-fit cursor-pointer
                     items-center gap-2 text-sm"
          >
            <input
              type="checkbox"
              required
              checked={confirmed}
              onChange={(event) => setConfirmed(event.target.checked)}
              className="h-5 w-5 accent-primary"
            />
            أؤكد صحة بيانات المتدرب
          </label>

          {/* Validation Error */}
          {error && (
            <div
              role="alert"
              className="rounded-md border border-red-200
                       bg-red-50 p-3 text-sm text-danger"
            >
              {error}
            </div>
          )}

          {/* Form Actions */}
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="Primary" ref={submitButtonRef} type="submit">
              إضافة المتدرب
            </Button>

            <Button variant="Outline" type="button" onClick={handleClose}>
              إلغاء
            </Button>
          </div>
        </form>
        {pendingTrainee && (
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby={confirmationTitleId}
            aria-describedby={confirmationDescriptionId}
            style={{
              top: confirmationPosition.top,
              left: confirmationPosition.left,
              transform: "translateX(-50%)",
            }}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                event.preventDefault();
                event.stopPropagation();
                setPendingTrainee(null);
              } else if (event.key === "Tab") {
                if (
                  event.shiftKey &&
                  document.activeElement === cancelConfirmationRef.current
                ) {
                  event.preventDefault();
                  confirmButtonRef.current?.focus();
                } else if (
                  !event.shiftKey &&
                  document.activeElement === confirmButtonRef.current
                ) {
                  event.preventDefault();
                  cancelConfirmationRef.current?.focus();
                }
              }
            }}
            className="fixed z-50 w-[calc(100vw-2rem)] max-w-88
                     rounded-lg border border-border bg-white p-5
                     text-heading shadow-lg"
          >
            <Info size={18} className="text-primary" aria-hidden="true" />
            <h2
              id={confirmationTitleId}
              className="mt-4 text-[19px] font-bold leading-7"
            >
              هل أنت متأكد من إضافة المتدرب؟
            </h2>
            <p
              id={confirmationDescriptionId}
              className="mt-1 text-xs leading-5 text-muted"
            >
              راجع بيانات المتدرب قبل المتابعة.
            </p>
            <div className="mt-5 flex items-center gap-2">
              <Button
                variant="Outline"
                size="Small"
                ref={cancelConfirmationRef}
                type="button"
                onClick={() => setPendingTrainee(null)}
              >
                إلغاء
              </Button>
              <Button
                variant="Primary"
                size="Small"
                ref={confirmButtonRef}
                type="button"
                onClick={handleConfirmAdd}
              >
                تأكيد الإضافة
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
};

export default AddTraineeModal;
