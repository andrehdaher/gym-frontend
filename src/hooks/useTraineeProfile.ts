import { useState } from "react";
import useUnsavedChanges from "./useUnsavedChanges";
import { useToast } from "../components/common/Toast";
import { validatePersonalData } from "../functions/trainees";
import type { Trainee, TraineePersonalData } from "../types/trainee";
import useTrainees from "./useTrainees";

export default function useTraineeProfile(trainee: Trainee) {
  const { updateTrainee, renewTrainee, history } = useTrainees();
  const { showToast } = useToast();
  const [draft, setDraft] = useState<TraineePersonalData | null>(null);
  const [renewal, setRenewal] = useState<"closed" | "discard" | "open">("closed");
  const values = draft ?? trainee;
  const { data, nameError, phoneError } = validatePersonalData(values.name, values.phone);
  const dirty = draft !== null && (data.name !== trainee.name || data.phone !== trainee.phone);
  const canSave = dirty && !nameError && !phoneError;
  const blocker = useUnsavedChanges(dirty);

  function save() {
    if (!canSave) return;
    updateTrainee(trainee.id, data);
    setDraft(null);
    showToast({ tone: "success", title: "تم تعديل بيانات المتدرب بنجاح", description: `تم تحديث بيانات المتدرب ${data.name}` });
  }

  function renew(packageType: Trainee["package"], start: string, end: string) {
    renewTrainee(trainee.id, packageType, start, end);
    setRenewal("closed");
    showToast({ tone: "success", title: "تم تجديد الاشتراك بنجاح", description: `تم تحديث اشتراك المتدرب ${trainee.name}` });
  }

  return {
    values, nameError, phoneError, canSave, save, renew,
    entries: history.filter((entry) => entry.traineeId === trainee.id),
    editing: draft !== null,
    edit: () => setDraft(draft ?? { name: trainee.name, phone: trainee.phone }),
    change: (field: keyof TraineePersonalData, value: string) => setDraft({ ...values, [field]: value }),
    renewing: renewal === "open",
    requestRenewal: () => {
      if (!dirty) setDraft(null);
      setRenewal(dirty ? "discard" : "open");
    },
    closeRenewal: () => setRenewal("closed"),
    leaving: blocker.state === "blocked",
    confirming: blocker.state === "blocked" || renewal === "discard",
    cancelDiscard: () => {
      blocker.reset?.();
      setRenewal("closed");
    },
    discard: () => {
      setDraft(null);
      if (blocker.state === "blocked") {
        setRenewal("closed");
        blocker.proceed();
      } else setRenewal("open");
    },
  };
}
