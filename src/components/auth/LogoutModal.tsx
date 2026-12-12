import { TriangleAlert } from "lucide-react";
import ConfirmationDialog from "../common/ConfirmationDialog";
import Alert from "../common/Alert";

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
    <ConfirmationDialog
      isOpen={isOpen}
      onClose={() => {
        if (!isLoading) onClose();
      }}
      title="هل أنت متأكد من تسجيل الخروج؟"
      description="في حال قمت بتسجيل الخروج، ستحتاج إلى إدخال بيانات تسجيل الدخول مرة أخرى للوصول إلى لوحة التحكم."
      confirmLabel="تأكيد تسجيل الخروج"
      onConfirm={onConfirm}
      destructive
      size="confirmation"
      loading={isLoading}
      icon={
        <TriangleAlert
          size={22}
          className="text-danger"
          aria-hidden="true"
        />
      }
    >
      {error && <Alert tone="error" title={error} />}
    </ConfirmationDialog>
  );
};

export default LogoutModal;
