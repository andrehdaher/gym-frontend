import { useEffect, useId, useRef } from "react";
import type { ReactNode } from "react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  icon?: ReactNode;
  children?: ReactNode;
  footer?: ReactNode;
}

const Modal = ({
  isOpen,
  onClose,
  title,
  description,
  icon,
  children,
  footer,
}: ModalProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={
        description ? descriptionId : undefined
      }
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className="fixed inset-0 m-auto
                 w-[calc(100%-2rem)] max-w-md
                 max-h-[90dvh] overflow-y-auto
                 rounded-xl border border-border
                 bg-white p-6 text-heading
                 shadow-xl backdrop:bg-black/65"
    >
      {icon && (
        <div className="mb-4">
          {icon}
        </div>
      )}

      <h2
        id={titleId}
        className="text-lg font-bold"
      >
        {title}
      </h2>

      {description && (
        <p
          id={descriptionId}
          className="mt-3 text-sm leading-6 text-muted"
        >
          {description}
        </p>
      )}

      {children && (
        <div className="mt-4">
          {children}
        </div>
      )}

      {footer && (
        <div className="mt-6">
          {footer}
        </div>
      )}
    </dialog>
  );
};

export default Modal;