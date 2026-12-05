import { useState } from "react";
import { Outlet, useNavigate } from "react-router";

import Sidebar from "./Sidebar";
import Header from "./Header";
import LogoutModal from "../auth/LogoutModal";

const MainLayout = () => {
  const navigate = useNavigate();

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const [isLogoutModalOpen, setIsLogoutModalOpen] =
    useState(false);

  const openLogoutModal = () => {
    setIsLogoutModalOpen(true);
  };

  const closeLogoutModal = () => {
    setIsLogoutModalOpen(false);
  };

  const handleLogout = () => {
    // TODO: Connect real authentication logout.

    setIsLogoutModalOpen(false);
    setIsMenuOpen(false);

    navigate("/login", { replace: true });
  };

  return (
    <div className="flex min-h-dvh bg-background">

      {/* Desktop Sidebar */}
      <div
        className="sticky top-0 hidden h-dvh w-[var(--layout-sidebar-width)]
                   shrink-0 border-l border-border
                   md:block"
      >
        <Sidebar onLogout={openLogoutModal} />
      </div>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">

        <Header
          isMenuOpen={isMenuOpen}
          onToggleMenu={() =>
            setIsMenuOpen((previous) => !previous)
          }
        />

        {/* Mobile Navigation */}
        <div
          id="mobile-navigation"
          hidden={!isMenuOpen}
          className="border-b border-border md:hidden"
        >
          <Sidebar
            onNavigate={() => setIsMenuOpen(false)}
            onLogout={openLogoutModal}
          />
        </div>

        {/* Current Page */}
        <main className="min-w-0 flex-1 bg-white p-4 md:p-6 xl:p-[var(--layout-content-padding)]">
          <Outlet />
        </main>

      </div>

      {/* Logout Confirmation */}
      <LogoutModal
        isOpen={isLogoutModalOpen}
        onClose={closeLogoutModal}
        onConfirm={handleLogout}
      />

    </div>
  );
};

export default MainLayout;
