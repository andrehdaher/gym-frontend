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
    <aside className="flex h-full w-full flex-col bg-white p-4">

      {/* Logo */}
      <div
        className="mb-2 flex h-[68px] items-center
                   justify-center"
      >
        <img
          src={indexLogo}
          alt="INDEX"
          className="h-6 w-[120px]"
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
                `flex h-12 items-center gap-3 rounded-md
                 px-4 text-base transition-colors
                 ${
                   isActive
                     ? "bg-primary text-white"
                     : "text-muted hover:bg-gray-100"
                 }`
              }
            >
              <Icon size={22} aria-hidden="true" />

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
        <button
          type="button"
          onClick={onLogout}
          className="flex w-full items-center gap-3
                     rounded-md px-3 py-3
                     text-base font-medium text-danger
                     transition-colors hover:bg-red-50"
        >
          <LogOut size={20} />

          تسجيل الخروج
        </button>

      </div>
    </aside>
  );
};

export default Sidebar;
