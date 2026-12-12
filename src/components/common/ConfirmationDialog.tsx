import type { ReactNode } from "react";
import Button from "./Button";
import Modal from "./Modal";

export interface ConfirmationDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description?: string;
  confirmLabel: string;
  cancelLabel?: string;
  destructive?: boolean;
  loading?: boolean;
  icon?: ReactNode;
  size?: "default" | "confirmation";
  children?: ReactNode;
}

/** Example: <ConfirmationDialog isOpen={open} onClose={close} onConfirm={remove} title="حذف المتدرب؟" confirmLabel="حذف المتدرب" destructive /> */
export default function ConfirmationDialog({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel,
  cancelLabel = "إلغاء",
  destructive = false,
  loading = false,
  icon,
  size = "default",
  children,
}: ConfirmationDialogProps) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={loading ? () => {} : onClose}
      title={title}
      description={description}
      icon={icon}
      size={size}
      footer={
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="Outline" onClick={onClose} disabled={loading}>
            {cancelLabel}
          </Button>
          <Button
            variant={destructive ? "Destructive" : "Primary"}
            loading={loading}
            onClick={onConfirm}
          >
            {confirmLabel}
          </Button>
        </div>
      }
    >
      {children}
    </Modal>
  );
}
