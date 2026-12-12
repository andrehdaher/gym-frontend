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
  overlay?: ReactNode;
  size?: "package" | "default" | "wide" | "trainee" | "confirmation";
}

const Modal = ({
  isOpen,
  onClose,
  title,
  description,
  icon,
  children,
  footer,
  overlay,
  size = "default",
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
      aria-describedby={description ? descriptionId : undefined}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className={`fixed inset-0 m-auto
            w-[calc(100%-2rem)]
            max-h-[90dvh] ${overlay ? "overflow-visible" : "overflow-y-auto"}
            rounded-lg border border-border
            bg-white p-6 text-heading
            shadow-xl backdrop:bg-black/65
            ${size === "package" ? "max-w-[630px] md:min-h-[min(642px,90dvh)] md:p-8" : size === "wide" ? "max-w-240 md:p-8" : size === "trainee" ? "max-w-[1208px] md:p-8 md:rounded-xl" : size === "confirmation" ? "max-w-[480px]" : "max-w-[440px]"}`}
    >
      <div className={overlay ? "max-h-[calc(90dvh-3rem)] overflow-y-auto" : ""}>
      {icon && <div className="mb-4">{icon}</div>}

      <h2
        id={titleId}
        className={`font-bold ${size === "trainee" ? "text-[30px] leading-11" : size === "package" || size === "wide" || size === "confirmation" ? "text-2xl" : "text-lg"}`}
      >
        {title}
      </h2>
      {description && (
        <p id={descriptionId} className={`${size === "trainee" ? "mt-2" : "mt-3"} text-sm leading-6 text-muted`}>
          {description}
        </p>
      )}

      {children && <div className={size === "trainee" ? "mt-6" : "mt-4"}>{children}</div>}

      {footer && <div className={`mt-6`}>{footer}</div>}
      </div>
      {overlay}
    </dialog>
  );
};

export default Modal;
