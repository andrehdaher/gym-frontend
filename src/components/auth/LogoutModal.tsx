import { TriangleAlert } from "lucide-react";
import Modal from "../common/Modal";

interface LogoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  isLoading?: boolean;
  error?: string | null;
}

const LogoutModal = ({
  isOpen,
  onClose,
  onConfirm,
  isLoading = false,
  error = null,
}: LogoutModalProps) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={() => {
        if (!isLoading) onClose();
      }}
      title="هل أنت متأكد من تسجيل الخروج؟"
      description="في حال قمت بتسجيل الخروج، ستحتاج إلى إدخال بيانات تسجيل الدخول مرة أخرى للوصول إلى لوحة التحكم."
      icon={
        <TriangleAlert
          size={22}
          className="text-danger"
          aria-hidden="true"
        />
      }
      footer={
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onClose}
            disabled={isLoading}
            className="rounded-md border border-border
                       px-4 py-2.5 text-sm font-medium
                       transition-colors hover:bg-gray-100"
          >
            إلغاء
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={isLoading}
            className="rounded-md bg-danger
                       px-4 py-2.5 text-sm font-medium
                       text-white transition-colors
                       hover:bg-[#85270D]"
          >
            {isLoading
              ? "جارٍ تسجيل الخروج..."
              : "تأكيد تسجيل الخروج"}
          </button>
        </div>
      }
    >
      {error && (
        <p
          role="alert"
          className="rounded-md bg-red-50 p-3
                     text-sm text-danger"
        >
          {error}
        </p>
      )}
    </Modal>
  );
};

export default LogoutModal;