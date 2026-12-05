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
  wide?: boolean;
}

const Modal = ({
  isOpen,
  onClose,
  title,
  description,
  icon,
  children,
  footer,
  wide = false,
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
      className={`fixed inset-0 m-auto w-[calc(100%-2rem)]
                 max-h-[90dvh] overflow-y-auto rounded-[16px]
                 border border-border bg-white text-heading
                 shadow-xl backdrop:bg-black/65 ${wide ? "p-8" : "p-6"}`}
      style={{ maxWidth: wide ? 1208 : 476 }}
    >
      {icon && (
        <div className="mb-4">
          {icon}
        </div>
      )}

      <h2
        id={titleId}
        className={wide ? "text-[28px] font-medium leading-[44px]" : "text-lg font-medium leading-7"}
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
