import { useEffect, useId, useRef, useState } from "react";
import type { FormEvent } from "react";

import {
  UserRound,
  Phone,
  CalendarDays,
  ChevronDown,
  Info,
} from "lucide-react";

import Modal from "../common/Modal";

import { getSubscriptionDates } from "../../functions/trainees";

import type {
  Trainee,
  NewTrainee,
} from "../../types/trainee";

interface AddTraineeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (trainee: NewTrainee) => void;
}

const inputClass =
  "h-10 w-full rounded-md border border-[#A0ADBF] " +
  "bg-white px-3 pr-10 text-sm text-heading " +
  "outline-none transition-colors focus:border-primary " +
  "focus:ring-1 focus:ring-primary";

const labelClass =
  "mb-2 block text-sm font-medium text-heading";

const AddTraineeModal = ({
  isOpen,
  onClose,
  onAdd,
}: AddTraineeModalProps) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const [packageType, setPackageType] =
    useState<Trainee["package"] | "">("");

  const [confirmed, setConfirmed] = useState(false);
  const [error, setError] = useState("");
  const [pendingTrainee, setPendingTrainee] =
    useState<NewTrainee | null>(null);
  const [confirmationPosition, setConfirmationPosition] =
    useState({ top: 16, left: 0 });
  const submitButtonRef = useRef<HTMLButtonElement>(null);
  const cancelConfirmationRef = useRef<HTMLButtonElement>(null);
  const confirmButtonRef = useRef<HTMLButtonElement>(null);
  const wasConfirmationOpen = useRef(false);
  const confirmationTitleId = useId();
  const confirmationDescriptionId = useId();

  const dates = packageType
    ? getSubscriptionDates(packageType)
    : null;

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

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setError("");

    if (!name.trim()) {
      setError("يرجى إدخال الاسم الكامل");
      return;
    }

    const normalizedPhone = phone
      .trim()
      .replace(/[٠-٩]/g, (digit) =>
        String("٠١٢٣٤٥٦٧٨٩".indexOf(digit))
      )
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
        Math.min(window.innerWidth - 16 - panelWidth / 2, centeredLeft)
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

          <h3 className="text-base font-bold">
            معلومات المتدرب
          </h3>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

            {/* Full Name */}
            <div>
              <label
                htmlFor="trainee-name"
                className={labelClass}
              >
                الاسم الكامل
                <span className="mr-1 text-danger">*</span>
              </label>

              <div className="relative">
                <UserRound
                  size={18}
                  aria-hidden="true"
                  className="pointer-events-none absolute
                             right-3 top-1/2
                             -translate-y-1/2 text-[#858E88]"
                />

                <input
                  id="trainee-name"
                  type="text"
                  autoComplete="off"
                  required
                  value={name}
                  placeholder="أدخل الاسم الكامل"
                  onChange={(event) =>
                    setName(event.target.value)
                  }
                  className={inputClass}
                />
              </div>
            </div>

            {/* Phone Number */}
            <div>
              <label
                htmlFor="trainee-phone"
                className={labelClass}
              >
                رقم الجوال
                <span className="mr-1 text-danger">*</span>
              </label>

              <div className="relative">
                <Phone
                  size={18}
                  aria-hidden="true"
                  className="pointer-events-none absolute
                             right-3 top-1/2
                             -translate-y-1/2 text-[#858E88]"
                />

                <input
                  id="trainee-phone"
                  type="tel"
                  autoComplete="off"
                  required
                  value={phone}
                  placeholder="أدخل رقم الجوال"
                  onChange={(event) =>
                    setPhone(event.target.value)
                  }
                  className={`${inputClass} text-right`}
                />
              </div>
            </div>

          </div>
        </section>

        {/* Subscription Information */}
        <section className="space-y-4">

          <h3 className="text-base font-bold">
            معلومات الباقة
          </h3>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">

            {/* Package */}
            <div>
              <label
                htmlFor="trainee-package"
                className={labelClass}
              >
                الباقة المختارة
                <span className="mr-1 text-danger">*</span>
              </label>

              <div className="relative">
                <ChevronDown
                  size={18}
                  aria-hidden="true"
                  className="pointer-events-none absolute
                             right-3 top-1/2
                             -translate-y-1/2 text-[#858E88]"
                />

                <select
                  id="trainee-package"
                  value={packageType}
                  required
                  onChange={(event) =>
                    setPackageType(
                      event.target.value as
                        | Trainee["package"]
                        | ""
                    )
                  }
                  className={`${inputClass} appearance-none`}
                >
                  <option value="">
                    اختر باقة الاشتراك
                  </option>

                  <option value="monthly">
                    باقة شهرية
                  </option>

                  <option value="semiAnnual">
                    باقة نصف سنوية
                  </option>

                  <option value="annual">
                    باقة سنوية
                  </option>
                </select>
              </div>
            </div>

            {/* Start Date */}
            <div>
              <label
                htmlFor="subscription-start"
                className={labelClass}
              >
                بداية الاشتراك
              </label>

              <div className="relative">
                <CalendarDays
                  size={18}
                  aria-hidden="true"
                  className="pointer-events-none absolute
                             right-3 top-1/2
                             -translate-y-1/2 text-[#858E88]"
                />

                <input
                  id="subscription-start"
                  type="text"
                  readOnly
                  dir="ltr"
                  value={dates?.startDate ?? ""}
                  placeholder="------"
                  className={`${inputClass}
                              cursor-default bg-[#EFF0F2]
                              text-right text-muted`}
                />
              </div>
            </div>

            {/* Expiry Date */}
            <div>
              <label
                htmlFor="subscription-end"
                className={labelClass}
              >
                نهاية الاشتراك
                <span className="mr-1 text-danger">*</span>
              </label>

              <div className="relative">
                <CalendarDays
                  size={18}
                  aria-hidden="true"
                  className="pointer-events-none absolute
                             right-3 top-1/2
                             -translate-y-1/2 text-[#858E88]"
                />

                <input
                  id="subscription-end"
                  type="text"
                  readOnly
                  dir="ltr"
                  value={dates?.expiryDate ?? ""}
                  placeholder="------"
                  className={`${inputClass}
                              cursor-default bg-[#EFF0F2]
                              text-right text-muted`}
                />
              </div>
            </div>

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
            onChange={(event) =>
              setConfirmed(event.target.checked)
            }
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

          <button
            ref={submitButtonRef}
            type="submit"
            className="rounded-md bg-primary px-5 py-2.5
                       text-sm font-medium text-white
                       transition-colors hover:bg-primary-hover"
          >
            إضافة المتدرب
          </button>

          <button
            type="button"
            onClick={handleClose}
            className="rounded-md border border-[#A0ADBF]
                       bg-white px-5 py-2.5
                       text-sm font-medium text-heading
                       transition-colors hover:bg-gray-100"
          >
            إلغاء
          </button>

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
          className="fixed z-50 w-[calc(100vw-2rem)] max-w-[352px]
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
            <button
              ref={cancelConfirmationRef}
              type="button"
              onClick={() => setPendingTrainee(null)}
              className="h-8 rounded-md border border-[#A0ADBF] px-2.5
                         text-xs font-medium transition-colors hover:bg-gray-100"
            >
              إلغاء
            </button>
            <button
              ref={confirmButtonRef}
              type="button"
              onClick={handleConfirmAdd}
              className="h-8 rounded-md bg-primary px-2.5 text-xs
                         font-medium text-white transition-colors
                         hover:bg-primary-hover"
            >
              تأكيد الإضافة
            </button>
          </div>
        </div>
      )}
    </Modal>
    </>
  );
};

export default AddTraineeModal;
