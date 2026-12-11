import { LogOut } from "lucide-react";
import { NavLink } from "react-router";
import Avatar from "../common/Avatar";
import indexLogo from "../../assets/index-logo.svg";
import { navigationItems } from "../../constants/navigation";

interface SidebarProps {
  direction: "rtl" | "ltr";
  onLogout: () => void;
  userName?: string;
  userRole?: string;
}

export default function Sidebar({
  direction,
  onLogout,
  userName = "الأدمن",
  userRole = "مدير النادي",
}: SidebarProps) {
  const initials = userName.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join("");

  return (
    <aside dir={direction} className="flex h-full min-h-0 w-full flex-col overflow-y-auto border-e border-border bg-white px-4 py-6">
      <div className="mb-6 flex justify-center">
        <img src={indexLogo} alt="INDEX" className="h-5 w-25" />
      </div>
      <nav aria-label="القائمة الرئيسية" className="flex flex-col gap-2">
        {navigationItems.map(({ path, title, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `flex min-h-10 items-center gap-3 rounded-md px-3 text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${isActive ? "bg-primary text-text-inverse" : "text-muted hover:bg-surface-subtle"}`
            }
          >
            {Icon && <Icon size={20} aria-hidden="true" className="shrink-0" />}
            <span className="min-w-0 text-start">{title}</span>
          </NavLink>
        ))}
      </nav>
      <div className="mt-auto pt-8">
        <div className="mb-4 flex min-w-0 items-center gap-2">
          <Avatar initials={initials} size="medium" className="rounded-2xl" />
          <div className="min-w-0">
            <p className="truncate text-[13px] font-medium text-heading">{userName}</p>
            <p className="truncate text-xs text-muted">{userRole}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onLogout}
          className="flex min-h-10 w-full items-center gap-3 rounded-md px-3 text-[13px] font-medium text-rust hover:bg-surface-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <LogOut size={20} aria-hidden="true" className="shrink-0" />
          <span>تسجيل الخروج</span>
        </button>
      </div>
    </aside>
  );
}
