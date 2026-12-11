import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { ReactNode } from "react";
import Alert, { type FeedbackTone } from "./Alert";

interface ToastItem {
  id: number;
  tone: FeedbackTone;
  title: string;
  description?: string;
  duration: number;
}
interface ToastOptions {
  tone?: FeedbackTone;
  title: string;
  description?: string;
  duration?: number;
}
interface ToastContextValue {
  showToast: (options: ToastOptions) => number;
  dismissToast: (id: number) => void;
}
const ToastContext = createContext<ToastContextValue | null>(null);
let nextId = 0;

/** Place once around the app, then call useToast().showToast({ tone: "success", title: "تم الحفظ" }). */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const dismissToast = useCallback(
    (id: number) =>
      setItems((current) => current.filter((item) => item.id !== id)),
    [],
  );
  const showToast = useCallback(
    ({ tone = "info", title, description, duration = 5000 }: ToastOptions) => {
      const id = ++nextId;
      setItems((current) =>
        [...current, { id, tone, title, description, duration }].slice(-3),
      );
      return id;
    },
    [],
  );
  const value = useMemo(
    () => ({ showToast, dismissToast }),
    [showToast, dismissToast],
  );
  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        className="pointer-events-none fixed inset-x-4 bottom-4 z-100 flex flex-col items-end gap-2"
        aria-label="الإشعارات"
      >
        {items.map((item) => (
          <ToastMessage
            key={item.id}
            item={item}
            dismiss={() => dismissToast(item.id)}
          />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

function ToastMessage({
  item,
  dismiss,
}: {
  item: ToastItem;
  dismiss: () => void;
}) {
  useEffect(() => {
    if (item.duration <= 0) return;
    const timer = window.setTimeout(dismiss, item.duration);
    return () => window.clearTimeout(timer);
  }, [item.duration, dismiss]);
  return (
    <div className="pointer-events-auto w-full max-w-90">
      <Alert
        tone={item.tone}
        title={item.title}
        description={item.description}
        onClose={dismiss}
        surface="muted"
        className="max-w-90"
      />
    </div>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error("useToast must be used inside ToastProvider");
  return context;
}
