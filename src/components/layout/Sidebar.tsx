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
    <aside className="flex h-full w-full flex-col items-end gap-6 bg-white px-4 py-6">

      {/* Logo */}
      <div className="flex w-full items-center justify-center">
        <img
          src={indexLogo}
          alt="INDEX"
          className="h-5 w-[100px]"
        />
      </div>

      {/* Navigation */}
      <nav
        aria-label="القائمة الرئيسية"
        className="w-full space-y-2"
      >
        {navigationItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onNavigate}
              className={({ isActive }) =>
                `flex h-10 w-full items-center gap-3 rounded-md
                 px-3 text-[13px] font-medium leading-6 transition-colors
                 ${
                   isActive
                     ? "bg-primary text-white"
                     : "text-muted hover:bg-gray-100"
                 }`
              }
            >
              <Icon size={20} className="shrink-0" aria-hidden="true" />

              <span className="min-w-0 flex-1 whitespace-nowrap text-right">{item.title}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* User Information */}
      <div className="mt-auto w-full space-y-6">

        <div className="space-y-0 text-right">
          <p className="text-[13px] font-medium leading-6 text-heading">
            {userName}
          </p>

          <p className="text-xs leading-5 text-muted">
            {userRole}
          </p>
        </div>

        {/* Logout Button */}
        <button
          type="button"
          onClick={onLogout}
          className="flex h-10 w-full items-center gap-3
                     rounded-md px-3
                     text-[13px] font-medium leading-6 text-danger
                     transition-colors hover:bg-red-50"
        >
          <LogOut size={20} className="shrink-0" />

          <span className="min-w-0 flex-1 whitespace-nowrap text-right">تسجيل الخروج</span>
        </button>

      </div>
    </aside>
  );
};

export default Sidebar;
