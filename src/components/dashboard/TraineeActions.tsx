import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

import { CreditCard, Ellipsis, UserRound } from "lucide-react";

import { canRenewSubscription } from "../../functions/trainees";
import type { Trainee } from "../../types/trainee";

export type MenuPlacement = "status" | "actions";

interface TraineeActionsProps {
  trainee: Trainee;
  isSelected: boolean;
  isOpen: boolean;
  menuId: string;
  onToggle: (trigger: HTMLButtonElement) => void;
}

export interface OpenTraineeMenu {
  trainee: Trainee;
  trigger: HTMLButtonElement;
  placement: MenuPlacement;
}

interface TraineeActionsMenuProps {
  openMenu: OpenTraineeMenu;
  menuId: string;
  onClose: () => void;
  onViewAccount: (trainee: Trainee) => void;
  onRenewSubscription: (trainee: Trainee) => void;
}

const getMenuPosition = (
  trigger: HTMLButtonElement,
  placement: MenuPlacement,
  canRenew: boolean
) => {
  const rect = trigger.getBoundingClientRect();
  const width = Math.min(160, window.innerWidth - 16);
  const height = canRenew ? 92 : 48;
  const gap = 4;

  if (placement === "status") {
    const left =
      rect.left - width - gap >= 8
        ? rect.left - width - gap
        : rect.right + width + gap <= window.innerWidth - 8
          ? rect.right + gap
          : Math.max(8, Math.min(rect.left, window.innerWidth - width - 8));

    return {
      top: Math.max(8, Math.min(rect.top, window.innerHeight - height - 8)),
      left,
      width,
    };
  }

  return {
    top:
      rect.bottom + height + gap <= window.innerHeight
        ? rect.bottom + gap
        : Math.max(8, rect.top - height - gap),
    left: Math.max(8, Math.min(rect.left, window.innerWidth - width - 8)),
    width,
  };
};

const TraineeActions = ({
  trainee,
  isSelected,
  isOpen,
  menuId,
  onToggle,
}: TraineeActionsProps) => (
  <button
    type="button"
    onClick={(event) => onToggle(event.currentTarget)}
    aria-label={`إجراءات ${trainee.name}`}
    aria-expanded={isOpen}
    aria-controls={isOpen ? menuId : undefined}
    className={`inline-flex items-center justify-center rounded-md p-2
                transition-colors focus-visible:outline-2 focus-visible:outline-offset-2
                focus-visible:outline-primary ${
                  isSelected
                    ? "text-white hover:bg-white/20"
                    : "text-heading hover:bg-gray-100"
                }`}
  >
    <Ellipsis size={20} aria-hidden="true" />
  </button>
);

export const TraineeActionsMenu = ({
  openMenu,
  menuId,
  onClose,
  onViewAccount,
  onRenewSubscription,
}: TraineeActionsMenuProps) => {
  const menuRef = useRef<HTMLDivElement>(null);
  const { trainee, trigger, placement } = openMenu;
  const canRenew = canRenewSubscription(trainee.status);

  useEffect(() => {
    menuRef.current?.querySelector<HTMLButtonElement>("button")?.focus({
      preventScroll: true,
    });

    const handleOutsideClick = (event: PointerEvent) => {
      const target = event.target as Node;

      if (!menuRef.current?.contains(target) && !trigger.contains(target)) {
        onClose();
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        trigger.focus({ preventScroll: true });
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    window.addEventListener("resize", onClose);
    window.addEventListener("scroll", onClose, true);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
      window.removeEventListener("resize", onClose);
      window.removeEventListener("scroll", onClose, true);
    };
  }, [onClose, trigger]);

  const handleAction = (action: (trainee: Trainee) => void) => {
    onClose();
    trigger.focus({ preventScroll: true });
    action(trainee);
  };

  return createPortal(
    <div
      id={menuId}
      ref={menuRef}
      dir="rtl"
      role="group"
      aria-label={`إجراءات ${trainee.name}`}
      style={getMenuPosition(trigger, placement, canRenew)}
      className="fixed z-50 space-y-1 rounded-lg border border-border bg-white p-1 shadow-lg"
      onBlur={(event) => {
        if (
          !event.currentTarget.contains(event.relatedTarget) &&
          event.relatedTarget !== trigger
        ) {
          onClose();
        }
      }}
    >
      <button
        type="button"
        onClick={() => handleAction(onViewAccount)}
        className={`flex h-10 w-full items-center gap-3 rounded-md px-3 text-sm
                    font-medium transition-colors ${
                      canRenew
                        ? "text-heading hover:bg-primary hover:text-white"
                        : "bg-primary text-white hover:bg-primary-hover"
                    }`}
      >
        <UserRound size={17} aria-hidden="true" />
        عرض الحساب
      </button>

      {canRenew && (
        <button
          type="button"
          onClick={() => handleAction(onRenewSubscription)}
          className="flex h-10 w-full items-center gap-3 rounded-md bg-primary px-3
                     text-sm font-medium text-white transition-colors hover:bg-primary-hover"
        >
          <CreditCard size={17} aria-hidden="true" />
          تجديد الاشتراك
        </button>
      )}
    </div>,
    document.body
  );
};

export default TraineeActions;
