import Button from "../common/Button";
import { LogOut } from "lucide-react";
import { NavLink } from "react-router";

import indexLogo from "../../assets/index-logo.svg";
import { navigationItems } from "../../constants/navigation";

interface SidebarProps {
  onNavigate?: () => void;
  onLogout: () => void;
  userName?: string;
  userRole?: string;
}

const Sidebar = ({
  onNavigate,
  onLogout,
  userName = "الأدمن",
  userRole = "مدير النادي",
}: SidebarProps) => {
  return (
    <aside className="flex h-full w-full flex-col bg-white px-4 py-6">

      {/* Logo */}
      <div
        className="mb-6 flex h-5 items-center
                   justify-center"
      >
        <img
          src={indexLogo}
          alt="INDEX"
          className="h-5 w-25"
        />
      </div>

      {/* Navigation */}
      <nav
        aria-label="القائمة الرئيسية"
        className="space-y-2"
      >
        {navigationItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onNavigate}
              className={({ isActive }) =>
                `flex h-10 items-center gap-3 rounded-md
                 px-3 text-[13px] transition-colors
                 ${
                   isActive
                     ? "bg-primary text-text-inverse"
                     : "text-muted hover:bg-surface-subtle"
                 }`
              }
            >
              <Icon size={20} aria-hidden="true" />

              <span>{item.title}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* User Information */}
      <div className="mt-auto space-y-6 px-2 pt-8">

        <div className="space-y-1">
          <p className="text-base font-bold text-heading">
            {userName}
          </p>

          <p className="text-sm text-muted">
            {userRole}
          </p>
        </div>

        {/* Logout Button */}
        <Button variant="Tertiary"
          type="button"
          onClick={onLogout}
          className="w-full text-rust"
        >
          <LogOut size={20} />

          تسجيل الخروج
        </Button>

      </div>
    </aside>
  );
};

export default Sidebar;
