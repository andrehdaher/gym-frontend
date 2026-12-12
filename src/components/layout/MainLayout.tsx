import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Outlet, useNavigate } from "react-router";
import { X } from "lucide-react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import LogoutModal from "../auth/LogoutModal";

function observeDirection(notify: () => void) {
  const observer = new MutationObserver(notify);
  observer.observe(document.documentElement, { attributeFilter: ["dir"] });
  return () => observer.disconnect();
}

export default function MainLayout() {
  const direction = useSyncExternalStore(observeDirection, () => document.dir === "ltr" ? "ltr" : "rtl");
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isMenuOpen || isLogoutModalOpen) return;
    menuButtonRef.current = document.activeElement as HTMLElement;
    const drawer = drawerRef.current;
    drawer?.querySelector<HTMLElement>("a, button")?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
      if (event.key !== "Tab" || !drawer) return;
      const focusable = [...drawer.querySelectorAll<HTMLElement>("a, button")];
      const first = focusable[0];
      const last = focusable.at(-1);
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      menuButtonRef.current?.focus();
    };
  }, [isMenuOpen, isLogoutModalOpen]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [isMenuOpen]);

  const handleLogout = () => {
    setIsLogoutModalOpen(false);
    setIsMenuOpen(false);
    navigate("/login", { replace: true });
  };

  return (
    <div dir={direction} className="flex min-h-dvh bg-white">
      <div className="sticky top-0 hidden h-dvh w-58 shrink-0 md:block">
        <Sidebar direction={direction} onLogout={() => setIsLogoutModalOpen(true)} />
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <Header direction={direction} isMenuOpen={isMenuOpen} onToggleMenu={() => setIsMenuOpen((open) => !open)} />
        <main className="min-w-0 flex-1 bg-white p-4 md:p-6 xl:p-8"><Outlet /></main>
      </div>
      {isMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <button type="button" aria-label="إغلاق القائمة" className="absolute inset-0 bg-black/40" onClick={() => setIsMenuOpen(false)} />
          <div id="mobile-navigation" ref={drawerRef} role="dialog" aria-modal="true" aria-label="القائمة الرئيسية" className="absolute inset-y-0 start-0 w-[min(232px,calc(100vw-48px))] bg-white">
            <button type="button" aria-label="إغلاق القائمة" onClick={() => setIsMenuOpen(false)} className="absolute end-3 top-3 z-10 rounded-md p-2 text-heading focus-visible:outline-2 focus-visible:outline-primary"><X size={20} aria-hidden="true" /></button>
            <Sidebar direction={direction} onLogout={() => setIsLogoutModalOpen(true)} />
          </div>
        </div>
      )}
      <LogoutModal isOpen={isLogoutModalOpen} onClose={() => setIsLogoutModalOpen(false)} onConfirm={handleLogout} />
    </div>
  );
}
